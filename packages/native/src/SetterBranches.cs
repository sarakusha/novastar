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
        private sealed partial class SetterBody
        {
            private void WriteSwitch(SwitchStatementSyntax node)
            {
                Line($"switch ({Expr(node.Expression)}) {{");
                foreach (var section in node.Sections)
                {
                    foreach (var label in section.Labels)
                    {
                        Line(label switch
                        {
                            CaseSwitchLabelSyntax item => $"case {Expr(item.Value)}:",
                            DefaultSwitchLabelSyntax => "default:",
                            _ => throw Unsupported(label)
                        });
                    }

                    indent++;
                    foreach (var statement in section.Statements)
                    {
                        if (statement is BreakStatementSyntax) Line("break;");
                        else Statement(statement);
                    }
                    indent--;
                }
                Line("}");
            }

            private string SwitchValue(SwitchExpressionSyntax node)
            {
                // A switch evaluates its input exactly once, including when several arms match it.
                var cases = new List<string>();
                foreach (var arm in node.Arms)
                {
                    if (arm.WhenClause != null) throw Unsupported(arm);
                    var label = arm.Pattern switch
                    {
                        ConstantPatternSyntax pattern => $"case {Expr(pattern.Expression)}:",
                        DiscardPatternSyntax when arm == node.Arms.Last() => "default:",
                        _ => throw Unsupported(arm.Pattern)
                    };
                    cases.Add($"{label} return {Expr(arm.Expression)};");
                }
                if (node.Arms.LastOrDefault()?.Pattern is not DiscardPatternSyntax)
                    cases.Add("default: throw new RangeError('Unmatched switch value');");
                return $"(() => {{ switch ({Expr(node.GoverningExpression)}) {{ {string.Join(" ", cases)} }} }})()";
            }

            private readonly HashSet<string> activeHelpers = new();
            private int helperId;

            // C# locals in a private helper can have the same names as the caller's inputs.
            private MethodDeclarationSyntax NameHelperLocals(MethodDeclarationSyntax helper)
            {
                var suffix = ++helperId;
                var names = helper.ParameterList.Parameters.Select(p => p.Identifier.ValueText)
                    .Concat(helper.Body.DescendantNodes().OfType<VariableDeclaratorSyntax>().Select(v => v.Identifier.ValueText))
                    .ToHashSet();
                var tokens = helper.DescendantTokens().Where(token => names.Contains(token.ValueText) && token.Parent switch
                {
                    ParameterSyntax parameter => token == parameter.Identifier,
                    VariableDeclaratorSyntax variable => token == variable.Identifier,
                    IdentifierNameSyntax id when id.Parent is MemberAccessExpressionSyntax member => id != member.Name,
                    IdentifierNameSyntax id => id.Ancestors().Contains(helper.Body),
                    _ => false
                });
                return helper.ReplaceTokens(tokens, (token, _) => SyntaxFactory.Identifier("$" + token.ValueText + suffix));
            }

            private MethodDeclarationSyntax FindHelper(InvocationExpressionSyntax call)
            {
                if (call.Expression is not IdentifierNameSyntax id || call.ArgumentList.Arguments.Any(arg => arg.NameColon != null))
                    throw Unsupported(call);
                var helpers = ((TypeDeclarationSyntax)method.Parent).Members.OfType<MethodDeclarationSyntax>()
                    .Where(candidate => candidate.Identifier.ValueText == id.Identifier.ValueText &&
                                        IsPrivate(candidate.Modifiers) && IsStatic(candidate.Modifiers) &&
                                        candidate.ParameterList.Parameters.Count == call.ArgumentList.Arguments.Count &&
                                        candidate.Body != null)
                    .ToArray();
                if (helpers.Length > 1)
                {
                    helpers = helpers.Where(candidate => candidate.ParameterList.Parameters
                        .Zip(call.ArgumentList.Arguments).All(pair =>
                            pair.First.Modifiers.Any() ? pair.Second.RefKindKeyword.IsKind(pair.First.Modifiers[0].Kind()) :
                            pair.Second.Expression is IdentifierNameSyntax argument &&
                            types.TryGetValue(argument.Identifier.ValueText, out var type) && type == pair.First.Type.ToString()))
                        .ToArray();
                }
                if (helpers.Length != 1 || activeHelpers.Contains(id.Identifier.ValueText))
                    throw Unsupported(call);
                return NameHelperLocals(helpers[0]);
            }

            private void InHelperScope(MethodDeclarationSyntax helper, Action writeBody)
            {
                var callerTypes = types.ToArray();
                var callerParametersUsed = parametersUsed.ToArray();
                var name = helper.Identifier.ValueText;
                activeHelpers.Add(name);
                types.Clear();
                foreach (var parameter in helper.ParameterList.Parameters)
                    types.Add(parameter.Identifier.ValueText, parameter.Type.ToString());
                try
                {
                    writeBody();
                }
                finally
                {
                    activeHelpers.Remove(name);
                    parametersUsed.Clear();
                    parametersUsed.UnionWith(callerParametersUsed);
                    types.Clear();
                    foreach (var (key, value) in callerTypes) types.Add(key, value);
                }
            }

            private string HelperExpression(InvocationExpressionSyntax call)
            {
                var helper = FindHelper(call);
                var parameters = helper.ParameterList.Parameters;
                if (parameters.Any(param => param.Modifiers.Count > 0) ||
                    helper.Body.Statements.Count != 1 ||
                    helper.Body.Statements[0] is not ReturnStatementSyntax { Expression: { } result })
                    throw Unsupported(call);
                var arguments = call.ArgumentList.Arguments.Select(arg => Expr(arg.Expression)).ToArray();
                var formals = parameters.Select(param => $"{param.Identifier.ValueText}: {InputType(param)}");
                string value = null;
                InHelperScope(helper, () => value = Expr(result));
                return $"(({string.Join(", ", formals)}) => {value})({string.Join(", ", arguments)})";
            }

            private bool TryWriteHelperGuard(IfStatementSyntax guard)
            {
                if (guard.Else != null || guard.Condition is not PrefixUnaryExpressionSyntax negation ||
                    !negation.IsKind(SyntaxKind.LogicalNotExpression) ||
                    negation.Operand is not InvocationExpressionSyntax call ||
                    !call.ArgumentList.Arguments.Any(arg => arg.RefKindKeyword.IsKind(SyntaxKind.OutKeyword))) return false;
                var failure = guard.Statement is BlockSyntax block && block.Statements.Count == 1
                    ? block.Statements[0] : guard.Statement;
                if (failure is not ReturnStatementSyntax ret ||
                    ret.Expression?.IsKind(SyntaxKind.NullLiteralExpression) != true) return false;
                WriteHelperCall(call, true);
                return true;
            }

            private void WriteHelperCall(InvocationExpressionSyntax call, bool rejectFalse = false)
            {
                var helper = FindHelper(call);
                var parameters = helper.ParameterList.Parameters;
                var arguments = call.ArgumentList.Arguments;
                var outputs = parameters.Where(param => param.Modifiers.Count != 0).ToArray();
                if (outputs.Length != 1 ||
                    outputs[0].Type.ToString() != "byte[]" ||
                    !outputs[0].Modifiers.Any(token => token.IsKind(SyntaxKind.OutKeyword) || token.IsKind(SyntaxKind.RefKeyword)))
                    throw Unsupported(call);
                var output = outputs[0];
                var outputIndex = parameters.IndexOf(output);
                var target = arguments[outputIndex];
                if (!target.RefKindKeyword.IsKind(output.Modifiers[0].Kind())) throw Unsupported(call);

                string destination;
                if (target.Expression is DeclarationExpressionSyntax { Designation: SingleVariableDesignationSyntax variable } &&
                    target.RefKindKeyword.IsKind(SyntaxKind.OutKeyword))
                {
                    destination = variable.Identifier.ValueText;
                    types.Add(destination, "byte[]");
                    Line($"let {destination}: Buffer;");
                }
                else if (target.Expression is IdentifierNameSyntax id &&
                         types.TryGetValue(id.Identifier.ValueText, out var type) && type == "byte[]")
                    destination = id.Identifier.ValueText;
                else throw Unsupported(call);

                var statements = helper.Body.Statements.AsEnumerable();
                if (rejectFalse)
                {
                    if (helper.ReturnType.ToString() != "bool" ||
                        statements.LastOrDefault() is not ReturnStatementSyntax success ||
                        success.Expression?.IsKind(SyntaxKind.TrueLiteralExpression) != true) throw Unsupported(call);
                    statements = statements.SkipLast(1).Select(statement =>
                    {
                        var returns = statement.DescendantNodesAndSelf().OfType<ReturnStatementSyntax>().ToArray();
                        if (returns.Any(ret => ret.Expression?.IsKind(SyntaxKind.FalseLiteralExpression) != true))
                            throw Unsupported(statement);
                        // The caller aborts on false, so it never observes an output cleared just before that return.
                        var discardedWrites = returns.Select(ret => ret.Parent?.ChildNodes().TakeWhile(n => n != ret).LastOrDefault())
                            .OfType<ExpressionStatementSyntax>()
                            .Where(st => st.Expression is AssignmentExpressionSyntax assign &&
                                         assign.IsKind(SyntaxKind.SimpleAssignmentExpression) &&
                                         assign.Left.ToString() == output.Identifier.ValueText &&
                                         assign.Right.IsKind(SyntaxKind.NullLiteralExpression));
                        var remaining = statement.RemoveNodes(discardedWrites, SyntaxRemoveOptions.KeepNoTrivia);
                        return remaining.ReplaceNodes(remaining.DescendantNodesAndSelf().OfType<ReturnStatementSyntax>(), (ret, _) =>
                            ret.WithExpression(SyntaxFactory.LiteralExpression(SyntaxKind.NullLiteralExpression)));
                    });
                }
                else if (helper.ReturnType.ToString() != "void") throw Unsupported(call);
                var inputs = Enumerable.Range(0, parameters.Count)
                    .Where(i => i != outputIndex || target.RefKindKeyword.IsKind(SyntaxKind.RefKeyword)).ToArray();
                var values = inputs.Select(i => Expr(arguments[i].Expression)).ToArray();
                var firstLine = body.Count;
                Line("");
                indent++;
                InHelperScope(helper, () =>
                {
                    var data = output.Identifier.ValueText;
                    if (target.RefKindKeyword.IsKind(SyntaxKind.OutKeyword)) Line($"let {data}: Buffer | null;");
                    foreach (var statement in statements) Statement(statement);
                    Line($"if ({data} === null) throw new RangeError('Invalid {helper.Identifier.ValueText} argument');");
                    Line($"return {data};");
                });
                indent--;
                // Structural input types are known once the helper body has visited their properties.
                var formals = inputs.Select(i =>
                    $"{parameters[i].Identifier.ValueText}: {(i == outputIndex ? "Buffer" : InputType(parameters[i]))}");
                body[firstLine] = new string(' ', indent * 2) + $"{destination} = (({string.Join(", ", formals)}) => {{";
                Line($"}})({string.Join(", ", values)});");
            }
        }
    }
}
