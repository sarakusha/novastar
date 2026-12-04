using System.Linq;
using System.Runtime.CompilerServices;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace gen
{
    internal static partial class Program
    {
        private sealed partial class SetterBody
        {
            private static readonly ConditionalWeakTable<SyntaxTree, SemanticModel> FlowModels = new();

            private static bool IsOverwritten(VariableDeclaratorSyntax variable)
            {
                if (variable.Parent is not VariableDeclarationSyntax { Variables.Count: 1 } declaration ||
                    declaration.Parent is not LocalDeclarationStatementSyntax local || local.Parent is not BlockSyntax block ||
                    local.FirstAncestorOrSelf<MethodDeclarationSyntax>() == null) return false;
                var next = block.Statements.IndexOf(local) + 1;
                if (next >= block.Statements.Count) return false;

                var model = FlowModels.GetValue(variable.SyntaxTree, tree =>
                    CSharpCompilation.Create("GeneratorFlow", new[] { tree },
                        new[] { MetadataReference.CreateFromFile(typeof(object).Assembly.Location) }).GetSemanticModel(tree));
                var symbol = model.GetDeclaredSymbol(variable);
                var flow = model.AnalyzeDataFlow(block.Statements[next], block.Statements.Last());
                // Captured locals and incomplete analyses keep their source initializer.
                return symbol != null && flow.Succeeded && flow.WrittenInside.Contains(symbol, SymbolEqualityComparer.Default) &&
                    !flow.Captured.Contains(symbol, SymbolEqualityComparer.Default) &&
                    !flow.DataFlowsIn.Contains(symbol, SymbolEqualityComparer.Default);
            }

            private static bool IsAddressConstant(ExpressionSyntax value) => value switch
            {
                LiteralExpressionSyntax => true,
                ParenthesizedExpressionSyntax parens => IsAddressConstant(parens.Expression),
                CastExpressionSyntax cast when cast.Type.ToString() is "byte" or "ushort" or "int" or "uint" => IsAddressConstant(cast.Expression),
                BinaryExpressionSyntax binary when binary.Kind() is SyntaxKind.RightShiftExpression or
                    SyntaxKind.AddExpression or SyntaxKind.SubtractExpression =>
                    IsAddressConstant(binary.Left) && IsAddressConstant(binary.Right),
                MemberAccessExpressionSyntax member when member.Expression.ToString() == "AddressMapping" =>
                    addressFieldTypes.ContainsKey(member.Name.ToString()),
                _ => false
            };

            private string LocalInitializer(VariableDeclaratorSyntax variable)
            {
                if (variable.Initializer == null) return "";
                var value = variable.Initializer.Value;
                var expression = Expr(value);
                if (!IsOverwritten(variable)) return " = " + expression;
                if (IsAddressConstant(value)) return "";
                // Keep allocations and calls in source order: they can validate input or throw.
                if (value is ArrayCreationExpressionSyntax or InvocationExpressionSyntax)
                {
                    Line(expression + ";");
                    return "";
                }
                return " = " + expression;
            }
        }
    }
}
