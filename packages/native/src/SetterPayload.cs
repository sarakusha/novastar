using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace gen
{
    internal static partial class Program
    {
        private static bool IsAddressMapping(string type) => type is "AddressMapping" or "AddressMappingScanner";

        // Some setters assign the array length to a local after declaring it as zero.
        // Fold only a single unconditional assignment that measures the actual payload.
        private static bool UsesAssignedPayloadLength(MethodDeclarationSyntax method, ExpressionSyntax payload,
            ExpressionSyntax length)
        {
            if (length is not IdentifierNameSyntax count || payload is not IdentifierNameSyntax buffer) return false;
            var writes = method.Body.DescendantNodes().OfType<AssignmentExpressionSyntax>()
                .Where(a => a.Left is IdentifierNameSyntax id && id.Identifier.ValueText == count.Identifier.ValueText).ToArray();
            return writes.Length == 1 && writes[0].IsKind(SyntaxKind.SimpleAssignmentExpression) &&
                writes[0].Parent?.Parent == method.Body &&
                writes[0].Right is BinaryExpressionSyntax coalesce && coalesce.IsKind(SyntaxKind.CoalesceExpression) &&
                coalesce.Right is LiteralExpressionSyntax { Token.Value: 0 } &&
                coalesce.Left is ConditionalAccessExpressionSyntax { Expression: IdentifierNameSyntax owner } access &&
                owner.Identifier.ValueText == buffer.Identifier.ValueText &&
                access.WhenNotNull is MemberBindingExpressionSyntax binding && binding.Name.Identifier.ValueText == "Length";
        }

        // Some setters assemble their request across several statements. Translate the whole
        // body in source order so a supported expression cannot hide an unsupported mutation.
        private static bool TryGenSetterBody(MethodDeclarationSyntax method, string name,
            out ICollection<string> lines, out string reason)
        {
            try
            {
                lines = new SetterBody(method).Generate(name);
                reason = null;
                return true;
            }
            catch (NotSupportedException error)
            {
                lines = null;
                reason = error.Message;
                return false;
            }
        }

        private sealed partial class SetterBody
        {
            private readonly MethodDeclarationSyntax method;
            private readonly Dictionary<string, string> types;
            private readonly HashSet<string> parametersUsed = new();
            private readonly List<string> body = new();
            private int indent = 2;

            internal SetterBody(MethodDeclarationSyntax method)
            {
                this.method = method;
                types = method.ParameterList.Parameters.ToDictionary(p => p.Identifier.ValueText, p => p.Type.ToString());
            }

            private void Line(string text) => body.Add(new string(' ', indent * 2) + text);

            private static NotSupportedException Unsupported(SyntaxNode node) =>
                new($"Unsupported {node.Kind()}: {node.ToString().Split('\n')[0].Trim()}");

            public ICollection<string> Generate(string name)
            {
                if (method.Body?.Statements.LastOrDefault() is not ReturnStatementSyntax
                    { Expression: ObjectCreationExpressionSyntax request } || request.Type.ToString() != "PackageRequestWriteData")
                    throw Unsupported(method);
                var args = request.ArgumentList.Arguments;
                if (args.Count != 16 || args[1].ToString() != "ComputerAddr" || args[8].ToString() != "(byte)0")
                    throw Unsupported(request);
                foreach (var statement in method.Body.Statements.SkipLast(1)) Statement(statement);

                var payload = Expr(args[12].Expression);
                var length = Expr(args[13].Expression);
                if (length != $"{payload}.length")
                    Line($"if ({payload}.length !== {length}) throw new RangeError('Invalid payload length');");
                // The splitter reads the broadcast flag from the second Request argument.
                Line($"const req = new Request({payload}, {Expr(args[11].Expression)}, '{name}');");
                var fields = new[] { "destination", "deviceType", "port", "rcvIndex" };
                for (var i = 0; i < fields.Length; i++)
                {
                    var expr = args[i + 2].Expression;
                    if (expr is CastExpressionSyntax literalCast) expr = literalCast.Expression;
                    if (expr.ToString() != "0") Line($"req.{fields[i]} = {Expr(args[i + 2].Expression)};");
                }
                Line($"req.address = ({Expr(args[6].Expression)} * 65536) + {Expr(args[7].Expression)};");
                Line("await this.connection.send(req);");
                var result = new List<string> { $"\n  // #{method.GetLocation().GetLineSpan().StartLinePosition.Line}", $"  async {name}(" };
                foreach (var parameter in method.ParameterList.Parameters.Where(p => parametersUsed.Contains(p.Identifier.ValueText)))
                {
                    var tsType = InputType(parameter);
                    result.Add($"    {parameter.Identifier.ValueText}: {tsType},");
                }
                result.Add("  ): Promise<void> {");
                result.AddRange(body);
                result.Add("  }");
                return result;
            }

            private string InputType(ParameterSyntax parameter)
            {
                return TsType(parameter.Type.ToString());
            }

            public string RoutingArgument(ArgumentSyntax argument, List<ParameterSyntax> inputs)
            {
                var parameters = method.ParameterList.Parameters;
                if (argument.Expression is MemberAccessExpressionSyntax { Expression: IdentifierNameSyntax owner } member &&
                    parameters.Any(p => p.Identifier.ValueText == owner.Identifier.ValueText))
                {
                    CheckInput(owner.Identifier.ValueText, parameters, inputs);
                    return Expr(member);
                }
                return ParseExpressionStatement(argument.Expression, parameters, inputs);
            }

            public string RoutingInputType(ParameterSyntax parameter) =>
                propertiesUsed.ContainsKey(parameter.Type.ToString()) ? InputType(parameter) : GetInputType(parameter.Type);

            private string TsType(string type)
            {
                var element = ElementType(type);
                if (element != null) return type == "byte[]" ? "number[] | Buffer" : $"Array<{TsType(element)}>";
                if (type is "byte" or "ushort" or "int" or "uint" or "float" or "double") return "number";
                if (type == "bool") return "boolean";
                if (type == "DateTime") return "Date";
                if (type is "Guid" or "string") return "string";
                if (IsEnum(type)) return type + "Enum";
                if (propertiesUsed.TryGetValue(type, out var fields))
                    return "{ " + string.Join("; ", fields.Select(p => $"{p.Key}: {TsType(p.Value)}")) + " }";
                throw new NotSupportedException($"Unsupported input type: {type}");
            }

            private readonly Dictionary<string, SortedDictionary<string, string>> propertiesUsed = new();
            private static readonly HashSet<string> enumNames = new();
            private static readonly Dictionary<string, TypeDeclarationSyntax> modelTypes = new();
            private static readonly Dictionary<string, string> addressFieldTypes = new();
            private static bool IsEnum(string type) => enumNames.Contains(type);

            internal static void RegisterTypes(IEnumerable<EnumDeclarationSyntax> enums, IEnumerable<TypeDeclarationSyntax> models)
            {
                enumNames.UnionWith(enums.Select(e => e.Identifier.ValueText));
                foreach (var group in models.GroupBy(m => m.Identifier.ValueText).Where(g => g.Count() == 1))
                    modelTypes[group.Key] = group.Single();
                foreach (var mapping in models.Where(m => IsAddressMapping(m.Identifier.ValueText)))
                {
                    foreach (var field in mapping.Members.OfType<FieldDeclarationSyntax>())
                        foreach (var v in field.Declaration.Variables)
                            addressFieldTypes[$"{mapping.Identifier.ValueText}.{v.Identifier.ValueText}"] = field.Declaration.Type.ToString();
                }
            }

            private static string ElementType(string type) => type.EndsWith("[]") ? type[..^2]
                : type.StartsWith("List<") && type.EndsWith('>') ? type[5..^1] : null;

            private static string ModelFieldType(string type, string name)
            {
                // System.Drawing.Rectangle is supplied by .NET rather than by a decompiled assembly.
                if (type == "Rectangle" && name is "X" or "Y" or "Width" or "Height") return "int";
                if (!modelTypes.TryGetValue(type, out var model)) return null;
                foreach (var member in model.Members.Where(m => IsPublic(m.Modifiers) && !IsStatic(m.Modifiers)))
                {
                    if (member is PropertyDeclarationSyntax p && p.Identifier.ValueText == name) return p.Type.ToString();
                    if (member is FieldDeclarationSyntax f && f.Declaration.Variables.Any(v => v.Identifier.ValueText == name))
                        return f.Declaration.Type.ToString();
                }
                return null;
            }

            private string Id(IdentifierNameSyntax identifier)
            {
                var name = identifier.Identifier.ValueText;
                if (!types.TryGetValue(name, out var type))
                {
                    var value = StaticLiteral((TypeDeclarationSyntax)method.Parent, name);
                    if (value != null) return Expr(value);
                    throw Unsupported(identifier);
                }
                parametersUsed.Add(name);
                return type == "float" ? $"Math.fround({name})" : name;
            }

            private static string Cast(string type, string value) => type switch
            {
                "byte" => $"({value} & 255)", "ushort" => $"({value} & 65535)",
                "uint" => $"({value} >>> 0)", "int" => $"({value} | 0)",
                "float" => $"Math.fround({value})", "double" => value,
                _ => throw new NotSupportedException($"Unsupported cast: {type}")
            };

            private string Expr(ExpressionSyntax node)
            {
                switch (node)
                {
                    case IdentifierNameSyntax id: return Id(id);
                    case LiteralExpressionSyntax literal when literal.Token.Value is float or double or byte or int or uint:
                        return Convert.ToString(literal.Token.Value, CultureInfo.InvariantCulture);
                    case LiteralExpressionSyntax literal when literal.IsKind(SyntaxKind.TrueLiteralExpression) ||
                            literal.IsKind(SyntaxKind.FalseLiteralExpression) || literal.IsKind(SyntaxKind.NullLiteralExpression):
                        return literal.Token.ValueText;
                    case ParenthesizedExpressionSyntax paren: return Expr(paren.Expression);
                    case CastExpressionSyntax cast: return IsEnum(cast.Type.ToString()) ? Expr(cast.Expression) : Cast(cast.Type.ToString(), Expr(cast.Expression));
                    case ConditionalExpressionSyntax conditional:
                        return $"({Expr(conditional.Condition)} ? {Expr(conditional.WhenTrue)} : {Expr(conditional.WhenFalse)})";
                    case BinaryExpressionSyntax binary: return Binary(binary);
                    case MemberAccessExpressionSyntax member:
                        var owner = member.Expression.ToString();
                        if (IsAddressMapping(owner) || owner == "MaxValueInfo") return member.ToString();
                        if (owner == "byte" && member.Name.ToString() == "MaxValue") return "255";
                        if (owner == "ushort" && member.Name.ToString() == "MaxValue") return "65535";
                        var memberName = member.Name.ToString();
                        var sourceType = TypeOf(member.Expression);
                        if (memberName is "Length" or "Count" && ElementType(sourceType) != null)
                            return $"{Expr(member.Expression)}.length";
                        if (IsEnum(owner)) return $"{owner}Enum.{member.Name}";
                        if (sourceType == "DateTime")
                        {
                            var date = Expr(member.Expression);
                            return memberName switch
                            {
                                "Year" => $"{date}.getFullYear()", "Month" => $"({date}.getMonth() + 1)",
                                "Day" => $"{date}.getDate()", "DayOfWeek" => $"{date}.getDay()",
                                "Hour" => $"{date}.getHours()", "Minute" => $"{date}.getMinutes()",
                                "Second" => $"{date}.getSeconds()", _ => throw Unsupported(member)
                            };
                        }
                        var propertyType = ModelFieldType(sourceType, memberName);
                        if (propertyType != null)
                        {
                            if (!propertiesUsed.TryGetValue(sourceType, out var fields)) propertiesUsed.Add(sourceType, fields = new());
                            fields[memberName] = propertyType;
                            return $"{Expr(member.Expression)}.{memberName}";
                        }
                        throw Unsupported(member);
                    case ElementAccessExpressionSyntax access when access.ArgumentList.Arguments.Count == 1 && ElementType(TypeOf(access.Expression)) != null:
                        return $"setterPayload.at({Expr(access.Expression)}, {Expr(access.ArgumentList.Arguments[0].Expression)})";
                    case ArrayCreationExpressionSyntax array when array.Type.ToString().StartsWith("byte[") && array.Type.RankSpecifiers.Count == 1:
                        var sizes = array.Type.RankSpecifiers[0].Sizes;
                        if (sizes.Count != 1) throw Unsupported(array);
                        if (array.Initializer == null) return $"Buffer.alloc({Expr(sizes[0])})";
                        if (sizes[0] is not OmittedArraySizeExpressionSyntax &&
                            (sizes[0] is not LiteralExpressionSyntax size || !Equals(size.Token.Value, array.Initializer.Expressions.Count)))
                            throw Unsupported(array);
                        return $"Buffer.from([{string.Join(", ", array.Initializer.Expressions.Select(Expr))}])";
                    case PrefixUnaryExpressionSyntax unary when unary.OperatorToken.Text is "-" or "!" or "~":
                        return $"({unary.OperatorToken.Text}{Expr(unary.Operand)})";
                    case InvocationExpressionSyntax call: return Invocation(call);
                    case SwitchExpressionSyntax sw: return SwitchValue(sw);
                    default: throw Unsupported(node);
                }
            }

            // Numeric promotion matters for division, right shift, and single-precision operations.
            private string TypeOf(ExpressionSyntax expression) => expression switch
            {
                IdentifierNameSyntax id when types.TryGetValue(id.Identifier.ValueText, out var type) => type,
                ParenthesizedExpressionSyntax p => TypeOf(p.Expression),
                CastExpressionSyntax cast => cast.Type.ToString(),
                LiteralExpressionSyntax literal => literal.Token.Value switch { float => "float", double => "double", uint => "uint", _ => "int" },
                ElementAccessExpressionSyntax access => ElementType(TypeOf(access.Expression)) ?? "unknown",
                MemberAccessExpressionSyntax m when ModelFieldType(TypeOf(m.Expression), m.Name.ToString()) is string t => t,
                MemberAccessExpressionSyntax member when addressFieldTypes.TryGetValue(member.ToString(), out var fieldType) => fieldType,
                BinaryExpressionSyntax binary => PromotedType(binary),
                _ => "int"
            };
            private string PromotedType(BinaryExpressionSyntax binary)
            {
                var a = TypeOf(binary.Left);
                var b = TypeOf(binary.Right);
                if (binary.OperatorToken.Text is ">>" or "<<") return a;
                if (a == "double" || b == "double") return "double";
                if (a == "float" || b == "float") return "float";
                if (a == "uint" && b == "uint") return "uint";
                // uint plus a variable int is promoted to long in C#.
                if (a == "uint" || b == "uint") return "long";
                return "int";
            }

            private string Binary(BinaryExpressionSyntax node)
            {
                var op = node.OperatorToken.Text;
                var left = Expr(node.Left);
                var right = Expr(node.Right);
                if (op == "==") op = "===";
                else if (op == "!=") op = "!==";
                else if (op == ">>" && TypeOf(node.Left) == "uint") op = ">>>";
                else if (op is not ("&&" or "||" or "<" or ">" or "<=" or ">=" or "+" or "-" or "*" or "/" or "%" or "|" or "&" or "^" or ">>" or "<<"))
                    throw Unsupported(node);
                var result = $"({left} {op} {right})";
                var type = PromotedType(node);
                if (op is "+" or "-" or "*" or "/" or "%")
                {
                    if (type is "int" or "uint")
                        return Cast(type, op == "*" ? $"Math.imul({left}, {right})" : result);
                    if (type == "float") return Cast(type, result);
                    if (type == "long" && op == "/") return $"Math.trunc({result})";
                }
                return result;
            }

            private string Invocation(InvocationExpressionSyntax call)
            {
                if (call.Expression.ToString() == "Math.Abs" && call.ArgumentList.Arguments.Count == 1)
                    return $"Math.abs({Expr(call.ArgumentList.Arguments[0].Expression)})";
                var args = call.ArgumentList.Arguments;
                if (call.Expression.ToString() == "Encoding.Unicode.GetBytes" && args.Count == 1 && TypeOf(args[0].Expression) == "string")
                    return $"Buffer.from({Expr(args[0].Expression)}.toWellFormed(), 'utf16le')";
                if (call.Expression is MemberAccessExpressionSyntax member && member.Name.ToString() == "ToByteArray" &&
                    args.Count == 0 && TypeOf(member.Expression) == "Guid")
                    return $"setterPayload.guidBytes({Expr(member.Expression)})";
                if (call.Expression.ToString() == "Math.Min" && args.Count == 2)
                    return $"Math.min({Expr(args[0].Expression)}, {Expr(args[1].Expression)})";
                if (call.Expression.ToString() == "Math.Pow" && call.ArgumentList.Arguments.Count == 2)
                    return $"Math.pow({Expr(call.ArgumentList.Arguments[0].Expression)}, {Expr(call.ArgumentList.Arguments[1].Expression)})";
                if (call.Expression.ToString() == "Math.Round" && args.Count == 2 &&
                    args[1].Expression is LiteralExpressionSyntax { Token.Value: int digits } && digits is >= 0 and <= 15)
                    return $"setterPayload.roundToEven({Expr(args[0].Expression)}, {digits})";
                if (call.Expression.ToString() == "byte.Parse" && args.Count == 1 &&
                    args[0].Expression is InvocationExpressionSyntax
                    { Expression: MemberAccessExpressionSyntax format } inner && format.Name.ToString() == "ToString" &&
                    inner.ArgumentList.Arguments.Count == 1 && inner.ArgumentList.Arguments[0].Expression is LiteralExpressionSyntax { Token.Value: "X2" } &&
                    TypeOf(format.Expression) is "int" or "uint")
                    return $"setterPayload.parseHexAsDecimalByte({Expr(format.Expression)})";
                return HelperExpression(call);
            }

            private void Statement(StatementSyntax node)
            {
                switch (node)
                {
                    case BlockSyntax block:
                        foreach (var statement in block.Statements) Statement(statement);
                        break;
                    case LocalDeclarationStatementSyntax local:
                        foreach (var variable in local.Declaration.Variables)
                        {
                            var type = local.Declaration.Type.ToString();
                            var id = variable.Identifier.ValueText;
                            if (type is not ("byte[]" or "bool" or "int" or "byte" or "uint" or "ushort" or "float" or "double")) throw Unsupported(local);
                            types[id] = type;
                            var annotation = type == "byte[]" ? "Buffer | null" : type == "bool" ? "boolean" : "number";
                            var init = LocalInitializer(variable);
                            Line($"let {id}: {annotation}{init};");
                        }
                        break;
                    case IfStatementSyntax conditional:
                        if (TryWriteHelperGuard(conditional)) break;
                        Line($"if ({Expr(conditional.Condition)}) {{");
                        indent++;
                        Statement(conditional.Statement);
                        indent--;
                        if (conditional.Else != null)
                        {
                            Line("} else {");
                            indent++;
                            Statement(conditional.Else.Statement);
                            indent--;
                        }
                        Line("}");
                        break;
                    case ForStatementSyntax loop when loop.Declaration?.Variables.Count == 1 && loop.Declaration.Type.ToString() == "int" &&
                        loop.Incrementors.Count == 1 && loop.Incrementors[0] is PostfixUnaryExpressionSyntax increment && increment.IsKind(SyntaxKind.PostIncrementExpression):
                        var iterator = loop.Declaration.Variables[0];
                        if (iterator.Initializer == null || iterator.Identifier.Text != increment.Operand.ToString() || loop.Condition == null) throw Unsupported(node);
                        types[iterator.Identifier.Text] = "int";
                        Line($"for (let {iterator.Identifier.Text} = {Expr(iterator.Initializer.Value)}; {Expr(loop.Condition)}; {iterator.Identifier.Text}++) {{");
                        indent++;
                        Statement(loop.Statement);
                        indent--;
                        Line("}");
                        break;
                    case ExpressionStatementSyntax { Expression: AssignmentExpressionSyntax assign }:
                        Assign(assign);
                        break;
                    case ExpressionStatementSyntax { Expression: InvocationExpressionSyntax call }:
                        CallStatement(call);
                        break;
                    case ReturnStatementSyntax ret when ret.Expression?.IsKind(SyntaxKind.NullLiteralExpression) == true:
                        Line("throw new RangeError('Invalid request arguments');");
                        break;
                    case SwitchStatementSyntax selector: WriteSwitch(selector); break;
                    default: throw Unsupported(node);
                }
            }

            private void Assign(AssignmentExpressionSyntax node)
            {
                var op = node.OperatorToken.Text;
                if (op is not ("=" or "+=" or "-=" or "|=" or "&=" or "%=")) throw Unsupported(node);
                var value = Expr(node.Right);
                if (node.Left is ElementAccessExpressionSyntax access && TypeOf(access.Expression) == "byte[]" &&
                    access.Expression is IdentifierNameSyntax buffer && !method.ParameterList.Parameters.Any(p => p.Identifier.Text == buffer.Identifier.Text) && access.ArgumentList.Arguments.Count == 1)
                {
                    var index = Expr(access.ArgumentList.Arguments[0].Expression);
                    if (op != "=") value = $"({Expr(access)} {op[..^1]} {value})";
                    Line($"{buffer}.writeUInt8({value} & 255, {index});");
                }
                else if (node.Left is IdentifierNameSyntax id && types.TryGetValue(id.Identifier.Text, out var type))
                {
                    if (op != "=") value = Cast(type, $"({id} {op[..^1]} {value})");
                    Line($"{id} = {value};");
                }
                else throw Unsupported(node);
            }

            private void CallStatement(InvocationExpressionSyntax call)
            {
                var args = call.ArgumentList.Arguments;
                if (call.Expression.ToString() == "Array.Copy" && args.Count is 3 or 5)
                {
                    var values = args.Select(a => Expr(a.Expression)).ToArray();
                    var copyArgs = args.Count == 3 ? new[] { values[0], "0", values[1], "0", values[2] } : values;
                    Line($"setterPayload.copy({string.Join(", ", copyArgs)});");
                }
                else if (call.Expression.ToString() == "PatchDataWithoutUnLockCodes" && args.Count == 3 && args[0].RefKindKeyword.IsKind(SyntaxKind.OutKeyword))
                {
                    var value = $"setterPayload.patchInteger({Expr(args[1].Expression)}, {Expr(args[2].Expression)})";
                    switch (args[0].Expression)
                    {
                        case DeclarationExpressionSyntax { Designation: SingleVariableDesignationSyntax decl }:
                            types[decl.Identifier.Text] = "byte[]";
                            Line($"let {decl.Identifier.Text} = {value};");
                            break;
                        case IdentifierNameSyntax id when types.TryGetValue(id.Identifier.Text, out var type) && type == "byte[]":
                            Line($"{id} = {value};");
                            break;
                        default: throw Unsupported(call);
                    }
                }
                else WriteHelperCall(call);
            }
        }
    }
}
