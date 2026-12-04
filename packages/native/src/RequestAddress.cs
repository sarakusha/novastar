using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace gen
{
    internal static partial class Program
    {
        private static ExpressionSyntax StripAddressCast(ExpressionSyntax value)
        {
            while (true)
            {
                switch (value)
                {
                    case ParenthesizedExpressionSyntax parens: value = parens.Expression; break;
                    case CastExpressionSyntax cast when cast.Type.ToString() == "ushort": value = cast.Expression; break;
                    default: return value;
                }
            }
        }

        // C# passes two ushort values to the request constructor. Collapse matching halves
        // into one expression only when the high word really is shifted by sixteen.
        private static string JoinAddress(ExpressionSyntax high, ExpressionSyntax low,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            if (high == null || low == null)
            {
                if (high == low) return null;
                throw new Exception("Incomplete request address");
            }

            var lowValue = ParseExpressionStatement(StripAddressCast(low), parameters, inputs, false);
            var upper = StripAddressCast(high);
            if (upper is BinaryExpressionSyntax shift && shift.IsKind(SyntaxKind.RightShiftExpression) &&
                shift.Right.ToString() == "16" &&
                ParseExpressionStatement(shift.Left, parameters, inputs, false) == lowValue)
                return lowValue;
            var highValue = ParseExpressionStatement(upper, parameters, inputs, false);
            if (uint.TryParse(highValue, out var h) && uint.TryParse(lowValue, out var l))
                return (((h & 0xFFFF) << 16) + (l & 0xFFFF)).ToString();
            return $"((({highValue}) & 0xffff) * 0x10000 + (({lowValue}) & 0xffff))";
        }

        // Find the local calculations that feed the two constructor arguments. An address
        // selected by a switch or adjusted in-place must run in the same order as in C#.
        private static string GetRequestAddress(MethodDeclarationSyntax method, ArgumentSyntax highArg,
            ArgumentSyntax lowArg, List<ParameterSyntax> inputs, List<string> setup,
            ArgumentSyntax readLength, ref string size, ISet<string> optionalSelectors = null)
        {
            var statements = method.Body.Statements.SkipLast(1).ToArray();
            var needed = new[] { highArg.Expression, lowArg.Expression }
                .SelectMany(expr => expr.DescendantNodesAndSelf().OfType<IdentifierNameSyntax>())
                .Select(id => id.Identifier.ValueText).ToHashSet();
            var assignments = statements.SelectMany(st => st.DescendantNodes().OfType<AssignmentExpressionSyntax>()).ToArray();
            var locals = statements.OfType<LocalDeclarationStatementSyntax>().SelectMany(st => st.Declaration.Variables)
                .ToDictionary(v => v.Identifier.ValueText);
            // Follow declaration initializers first, even through multiple levels of locals.
            int previous;
            do
            {
                previous = needed.Count;
                foreach (var name in needed.ToArray())
                    if (locals.TryGetValue(name, out var decl) && decl.Initializer != null)
                        needed.UnionWith(decl.Initializer.Value.DescendantNodesAndSelf().OfType<IdentifierNameSyntax>()
                            .Select(id => id.Identifier.ValueText));
            } while (previous != needed.Count);

            if (!assignments.Any(a => needed.Contains(a.Left.ToString())))
            {
                ExpressionSyntax Initial(ExpressionSyntax arg) =>
                    arg is IdentifierNameSyntax id && locals.TryGetValue(id.Identifier.ValueText, out var local)
                        ? local.Initializer?.Value : arg;
                return JoinAddress(Initial(highArg.Expression), Initial(lowArg.Expression),
                    method.ParameterList.Parameters, inputs) ?? throw new Exception("Uninitialized request address");
            }

            // Some readers select length and address in the same switch. Emit that switch
            // once, before the Request constructor.
            if (readLength?.Expression is IdentifierNameSyntax length) needed.Add(length.Identifier.ValueText);
            var selected = new HashSet<StatementSyntax>();
            do
            {
                previous = needed.Count;
                foreach (var statement in statements.Where(s => !selected.Contains(s)))
                {
                    var written = statement.DescendantNodes().OfType<AssignmentExpressionSyntax>()
                        .Select(a => a.Left.ToString()).Concat(statement.DescendantNodes()
                            .OfType<VariableDeclaratorSyntax>().Select(v => v.Identifier.ValueText));
                    if (!written.Any(needed.Contains)) continue;
                    selected.Add(statement);
                    needed.UnionWith(statement.DescendantNodes().OfType<IdentifierNameSyntax>()
                        .Select(id => id.Identifier.ValueText));
                }
            } while (previous != needed.Count);

            return new SetterBody(method).GenerateAddress(statements.Where(selected.Contains), highArg, lowArg,
                readLength, inputs, setup, ref size, optionalSelectors);
        }

        private sealed partial class SetterBody
        {
            public string GenerateAddress(IEnumerable<StatementSyntax> statements, ArgumentSyntax high,
                ArgumentSyntax low, ArgumentSyntax readLength, List<ParameterSyntax> inputs,
                List<string> setup, ref string size, ISet<string> optionalSelectors)
            {
                foreach (var statement in statements)
                {
                    if (statement is SwitchStatementSyntax { Expression: IdentifierNameSyntax selector } &&
                        !inputs.Any(p => p.Identifier.ValueText == selector.Identifier.ValueText))
                        optionalSelectors?.Add(selector.Identifier.ValueText);
                    Statement(statement);
                }
                if (readLength != null) size = Expr(readLength.Expression);
                var address = $"({Expr(high.Expression)} * 65536) + {Expr(low.Expression)}";
                foreach (var param in method.ParameterList.Parameters)
                    if (parametersUsed.Contains(param.Identifier.ValueText) && !inputs.Contains(param))
                        inputs.Add(param);
                setup.AddRange(body);
                return address;
            }
        }
    }
}
