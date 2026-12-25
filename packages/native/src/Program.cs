using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using static System.Console;


namespace gen
{
    internal static partial class Program
    {
        private static readonly Func<string, string> Common = path => $"common.{path}";

        private static string SourcePath(string outDir, string path) =>
            Path.GetRelativePath(outDir, path).Replace('\\', '/');

        private static int SourceLine(SyntaxToken identifier) =>
            identifier.GetLocation().GetLineSpan().StartLinePosition.Line + 1;

        private static string SourceLocation(string outDir, SyntaxToken identifier) =>
            $"{SourcePath(outDir, identifier.SyntaxTree.FilePath)}:{SourceLine(identifier)}";

        // Export indexes point to the generator call that assembles them.
        private static void WriteGeneratorSource(StreamWriter file, string outDir,
            [CallerFilePath] string path = "", [CallerLineNumber] int line = 0)
        {
            file.WriteLine($"// Source: {SourcePath(outDir, path)}:{line}");
        }

        private static void WriteTypeSource(StreamWriter file, string outDir, BaseTypeDeclarationSyntax node)
        {
            file.WriteLine($"// Source: {SourceLocation(outDir, node.Identifier)} ({node.Identifier.ValueText})");
        }

        private static ICollection<(string line, string comment)> GetLocationComment(string outDir,
            BaseTypeDeclarationSyntax declaration, params string[] comments)
        {
            var list = new List<(string line, string comment)>
            {
                ("/**", null),
            };
            list.AddRange(comments.Select(comment => ($" * {comment}", (string)null)));
            list.Add(($" * @see {SourceLocation(outDir, declaration.Identifier)}", null));

            list.Add((" */\n", null));
            return list;
        }

        private static SyntaxToken GetIdentifier(MemberDeclarationSyntax member) =>
            member switch
            {
                FieldDeclarationSyntax field => field.Declaration.Variables.First().Identifier,
                PropertyDeclarationSyntax props => props.Identifier,
                _ => throw new ArgumentException("Invalid Type")
            };

        private static string GetName(MemberDeclarationSyntax member) => GetIdentifier(member).ValueText;

        private static TypeSyntax GetType(MemberDeclarationSyntax member) =>
            member switch
            {
                FieldDeclarationSyntax field => field.Declaration.Type,
                PropertyDeclarationSyntax prop => prop.Type,
                _ => throw new ArgumentException("Invalid Type")
            };

        private static IEnumerable<TypeSyntax> GetDeepTypes(MemberDeclarationSyntax member)
        {
            var type = GetType(member);
            return type.Kind() switch
            {
                SyntaxKind.ArrayType => new[] { (type as ArrayTypeSyntax)?.ElementType },
                SyntaxKind.GenericName =>
                    ((GenericNameSyntax)type).TypeArgumentList.Arguments,
                _ => new[] { type },
            };
        }

        private static EqualsValueClauseSyntax GetInitializer(MemberDeclarationSyntax member) =>
            member switch
            {
                FieldDeclarationSyntax field => field.Declaration.Variables.First().Initializer,
                PropertyDeclarationSyntax props => props.Initializer,
                _ => throw new ArgumentException("Invalid Type")
            };

        private static string GetDefaultValue(string value, string typeName)
        {
            return value switch
            {
                "string.Empty" => "''",
                "byte.MaxValue" => "255",
                "ushort.MaxValue" => "65535",
                _ => typeName switch
                {
                    "float" => value.Replace("f", ""),
                    "uint" => value.Replace("u", ""),
                    _ => value.StartsWith($"{typeName}.") ? $"'{value.Replace($"{typeName}.", "")}'" : value,
                }
            };
        }

        private static string GetBrandedType(string typeName)
        {
            return typeName switch
            {
                "int" => Common("Int32"),
                "uint" => Common("UInt32"),
                "byte" => Common("UInt8"),
                "sbyte" => Common("Int8"),
                "ushort" or "char" => Common("UInt16"),
                "short" => Common("Int16"),
                "float" => Common("Numeric"),
                "double" => Common("Numeric"),
                "ulong" => Common("UInt64"),
                "bool" => Common("Bool"),
                "decimal" => "t.string",
                _ => null,
            };
        }

        private static string GetMixedType(string typeName)
        {
            return GetBrandedType(typeName) ?? typeName switch
            {
                // "float" => "t.number",
                // "double" => "t.number",
                "string" => "t.string",
                // "bool" => "t.boolean",
                "DateTime" => "DateFromISOString",
                "object" => "t.UnknownRecord",
                "Color" => "t.string",
                "DayOfWeek" => "t.string",
                "Point" => Common("PointFromString"),
                _ => typeName
            };
        }

        private static string GetTypeName(TypeSyntax type)
        {
            return type.Kind() switch
            {
                SyntaxKind.PredefinedType => (type as PredefinedTypeSyntax)?.Keyword.ValueText,
                SyntaxKind.ArrayType => GetTypeName((type as ArrayTypeSyntax)?.ElementType),
                SyntaxKind.IdentifierName => (type as IdentifierNameSyntax)?.Identifier.ValueText,
                SyntaxKind.GenericName =>
                    GetTypeName(((GenericNameSyntax)type).TypeArgumentList.Arguments.First()),
                _ => $"Unknown ({type.Kind()})"
            };
        }

        private static ICollection<string> AlignComments(ICollection<(string code, string comment)> lines)
        {
            var list = new List<string>();
            var maxLength = lines.Where(line => line.comment != null)
                .DefaultIfEmpty()
                .Max(line => line.code?.Length);
            foreach (var (code, comment) in lines)
            {
                list.Add(comment is { Length: > 0 }
                    ? string.Format($"{{0, -{maxLength}}}    {{1}}", code, $"// {comment}")
                    : code);
            }

            return list;
        }

        private static string Hex(int value)
        {
            var hex = $"{value:X}";
            var split = hex.Length - 4;
            if (split > 0) hex = $"{hex[..split]}_{hex[split..]}";
            return $"0x{hex}";
        }

        private static Dictionary<string, int> GenConstEnum(string outDir, TypeDeclarationSyntax node,
            Boolean removeConstMod = false, TypeDeclarationSyntax fallback = null)
        {
            static bool IsConstant(MemberDeclarationSyntax member) => IsPublic(member.Modifiers) &&
                (IsStatic(member.Modifiers) || IsConst(member.Modifiers)) &&
                (member is FieldDeclarationSyntax || member is PropertyDeclarationSyntax
                    { ExpressionBody.Expression: LiteralExpressionSyntax }) &&
                GetType(member).ToString() is "uint" or "int" or "byte" or "ushort" or "short" or "sbyte";

            var current = node.Members.Where(IsConstant);
            var members = (fallback == null
                ? current
                : current.Concat(fallback.Members.Where(IsConstant)).DistinctBy(GetName)).ToArray();
            if (members.Length == 0) return null;

            var dict = new Dictionary<string, int>();
            var name = node.Identifier.ValueText;
            var lines = new List<(string line, string comment)>(GetLocationComment(outDir, node))
                { ($"{(removeConstMod ? string.Empty : "const ")}enum {name} {{", null) };

            foreach (var member in members)
            {
                var initial = member is PropertyDeclarationSyntax property ? property.ExpressionBody.Expression
                    : GetInitializer(member).Value;
                var expr = initial is CastExpressionSyntax cast ? cast.Expression : initial;
                var memberName = GetName(member);
                var value = GetDefaultValue(expr.ToString(), GetTypeName(GetType(member)));
                string comment = string.Empty;
                if (int.TryParse(value, out var intValue))
                {
                    if (intValue > 9) comment = Hex(intValue);
                    dict.Add($"{name}.{memberName}", intValue);
                }

                lines.Add(($"  {memberName} = {value},", comment));
            }

            lines.Add(("}\n", null));
            lines.Add(($"export default {name};\n", null));
            using StreamWriter file = new(Path.Join(outDir, $"{name}.ts"));
            WriteTypeSource(file, outDir, node);
            if (fallback != null && members.Any(member => member.SyntaxTree != node.SyntaxTree))
                WriteTypeSource(file, outDir, fallback);
            foreach (var line in AlignComments(lines))
            {
                file.WriteLine(line);
            }

            return dict;
        }

        private static void GenEnum(string outDir, EnumDeclarationSyntax node, EnumDeclarationSyntax fallback, ChipCatalog catalog = null)
        {
            if (!node.Members.Any()) return;

            var name = node.Identifier.ValueText;
            if (name == "ChipType") return;
            if (name == "OldChipType") {
                name = "ChipType";
            }
            var codecFactory = name == "ChipType" ? "ChipTypeFromXml" : "EnumFromString";
            var lines = new List<(string line, string comment)>
            {
                ($"import {codecFactory} from '../lib/common/{codecFactory}';\n", null),
                ("/** @category Enums */", null),
                ($"export enum {name}Enum {{", null)
            };
            var members = node.Members.Concat(fallback?.Members ?? default).DistinctBy(m => m.Identifier.ValueText);
            foreach (var member in members)
            {
                var memberName = member.Identifier.ValueText;
                var eqValue = member.EqualsValue?.Value;
                    var comment = member.SyntaxTree == node.SyntaxTree ? string.Empty : "Used in earlier NovaLCT XML";
                if (eqValue != null)
                {
                    if (eqValue.Kind() == SyntaxKind.NumericLiteralExpression)
                    {
                        var value = int.Parse(((LiteralExpressionSyntax)eqValue).Token.ValueText);
                        if (value > 9) comment = Hex(value);
                        lines.Add(($"  {memberName} = {value},", comment));
                    }
                    else if (eqValue.Kind() == SyntaxKind.SimpleMemberAccessExpression)
                    {
                        var value = eqValue.ToString() switch {
                            "byte.MaxValue" => "255",
                            "ushort.MaxValue" => "65535",
                            _ => eqValue.ToString(),
                        };
                        lines.Add(($"  {memberName} = {value},", comment));
                    }
                    else
                    {
                        lines.Add(($"  {memberName} {member.EqualsValue},", comment));
                    }
                }
                else
                {
                    lines.Add(($"  {memberName},", comment));
                }
            }

            if (catalog != null)
            {
                foreach (var chip in catalog.Chips)
                {
                    var identifier = Regex.IsMatch(chip.Name, @"^\w+$") ? chip.Name : $"'{chip.Name}'";
                    lines.Add(($"  {identifier} = {chip.Code},", Hex(chip.Code)));
                }
            }
            lines.Add(("}\n", null));
            lines.AddRange(GetLocationComment(outDir, node, $"Codec for {{@link {name}Enum}}", "@category Codecs"));
            lines.Add(($"export const {name} = {codecFactory}({name}Enum, '{name}');\n", null));
            if (catalog != null)
            {
                var codes = string.Join(", ", catalog.Chips.Where(c => c.CabinetTool).Select(c => c.Code));
                lines.Add(($"const cabinetToolCodes = new Set<number>([{codes}]);", null));
                lines.Add(("/** Encode a known driver ID as NovaLCT 5.9.4's XML ChipType class with its cabinet-tool flag. */", null));
                lines.Add(("export function encodeChipTypeXml(code: ChipTypeEnum): { ChipCode: number; IsCabinetToolChip: boolean } {", null));
                lines.Add(("  if (!ChipType.is(code)) throw new TypeError('Unknown driver chip code');", null));
                lines.Add(("  return { ChipCode: code, IsCabinetToolChip: cabinetToolCodes.has(code) };", null));
                lines.Add(("}\n", null));
            }
            using StreamWriter file = new(Path.Join(outDir, $"{name}.ts"));
            WriteTypeSource(file, outDir, node);
            if (members.Any(member => member.SyntaxTree != node.SyntaxTree))
                WriteTypeSource(file, outDir, fallback);
            if (catalog != null) file.WriteLine($"// Source: {SourcePath(outDir, catalog.Path)}");
            foreach (var line in AlignComments(lines))
            {
                file.WriteLine(line);
            }
        }

        private static int FindCloseParentheses(string value)
        {
            if (value[0] == '(')
            {
                var count = 1;
                for (int i = 1; i < value.Length; i++)
                {
                    switch (value[i])
                    {
                        case '(':
                            count++;
                            break;
                        case ')':
                            if (--count == 0)
                            {
                                return i;
                            }

                            break;
                    }
                }
            }

            return -1;
        }

        private static string TrimParentheses(string value) =>
            value != null && value.StartsWith('(') && value.EndsWith(')') &&
            FindCloseParentheses(value) == value.Length - 1
                ? value.Substring(1, value.Length - 2)
                : value;

        private static IEnumerable<string> GetImports(BaseTypeDeclarationSyntax node)
        {
            var fieldsCollector = new FieldsCollector(node);
            fieldsCollector.Visit(node);
            return from field in fieldsCollector.Fields
                from type in GetDeepTypes(field)
                where type.Kind() != SyntaxKind.PredefinedType
                let typeName = GetTypeName(type)
                select typeName;
            // return GetBaseTypes(node).Union(filedImports);
        }

        /*
        private static void GetRecursiveImports(ICollection<BaseTypeDeclarationSyntax> types,
            ICollection<BaseTypeDeclarationSyntax> visited)
        {
            var enter = visited.Last();
            var enterImports = from typeName in GetImports(enter).Distinct()
                let node = types.FirstOrDefault(type => type.Identifier.ValueText == typeName)
                where node == null || !visited.Contains(node)
                select (typeName, node);
            foreach (var (typeName, node) in enterImports)
            {
                if (node != null)
                {
                    visited.Add(node);
                    GetRecursiveImports(types, visited);
                }
                else if (typeName != "DateTime") throw new Exception($"Unknown type {typeName}");
            }
        }
        */

        // A byte[] uses a base64 string on the wire. Other arrays use the item codec.
        private static string ModelFieldType(TypeSyntax type, bool encoded,
            ICollection<string> enums, ISet<string> modelNames)
        {
            if (type is ArrayTypeSyntax array)
                return GetTypeName(array.ElementType) == "byte"
                    ? encoded ? "string" : "Uint8Array"
                    : $"{ModelFieldType(array.ElementType, encoded, enums, modelNames)}[]";
            if (type is GenericNameSyntax generic)
            {
                var arguments = generic.TypeArgumentList.Arguments;
                var first = ModelFieldType(arguments[0], encoded, enums, modelNames);
                return generic.Identifier.ValueText switch
                {
                    "List" => $"{first}[]",
                    "Dictionary" => $"Record<{first}, {ModelFieldType(arguments[1], encoded, enums, modelNames)}>",
                    _ => throw new ArgumentException($"Unsupported model field type {type}")
                };
            }

            var name = GetTypeName(type);
            if (enums.Contains(name)) return encoded ? $"keyof typeof {name}Enum" : $"{name}Enum";

            return name switch
            {
                "byte" or "sbyte" or "short" or "ushort" or "char" or "int" or "uint" or "float" or "double" => "number",
                "ulong" => "bigint",
                "bool" => "boolean",
                "string" or "decimal" or "Color" or "DayOfWeek" => "string",
                "DateTime" => encoded ? "string" : "Date",
                "Point" => encoded ? "`${bigint}, ${bigint}`" : "common.Point",
                "object" => "Record<string, unknown>",
                _ when encoded && modelNames.Contains(name) => $"{name}Encoded",
                _ when encoded => $"t.OutputOf<typeof {name}>",
                _ => name
            };
        }

        private static IDictionary<string, string> GetPrivateInitializers(TypeDeclarationSyntax node)
        {
            var result = new Dictionary<string, string>();
            var collector = new PrivateFieldsCollector(node);
            collector.Visit(node);
            foreach (var member in collector.Fields)
            {
                var name = GetName(member);
                var initializer = GetInitializer(member);
                var type = GetType(member);
                var typeName = GetTypeName(type);
                if (initializer != null && initializer.Kind() == SyntaxKind.EqualsValueClause)
                {
                    var value = initializer.Value;
                    switch (value.Kind())
                    {
                        case SyntaxKind.ArrayCreationExpression:
                            break;
                        case SyntaxKind.ObjectCreationExpression:
                            break;
                        case SyntaxKind.CastExpression:
                            var expr = ((CastExpressionSyntax)value).Expression;
                            result.Add(name, GetDefaultValue(expr.ToString(), typeName));
                            break;
                        default:
                            result.Add(name, GetDefaultValue(value.ToString(), typeName));
                            break;
                    }
                }
            }

            return result;
        }

        private static ICollection<string> GenType(string outDir, TypeDeclarationSyntax node,
            IReadOnlyDictionary<string, string> parents, ISet<string> familyRoots, ISet<string> modelNames,
            ISet<string> identicalModels, ICollection<string> enums, IEnumerable<MemberDeclarationSyntax> legacyFields)
        {
            var privateInits = GetPrivateInitializers(node);
            var fieldsCollector = new FieldsCollector(node);
            var staticFieldsCollector = new StaticFieldsCollector(node);
            fieldsCollector.Visit(node);
            staticFieldsCollector.Visit(node);
            // if (fieldsCollector.Fields.Count == 0) return Array.Empty<string>();

            var className = node.Identifier.ValueText;
            var lines = new List<(string line, string comment)> { ("import * as t from 'io-ts';\n", null) };

            var isModel = modelNames.Contains(className);
            parents.TryGetValue(className, out var parent);
            // Derived classes inherit untagged fields, never the parent's literal xsi:type.
            var parentFields = parent == null || familyRoots.Contains(parent) ? parent : $"{parent}Base";
            var fieldsModel = parent == null ? className : $"{className}Base";
            var annotation = isModel ? $": t.Type<{fieldsModel}, {fieldsModel}Encoded, unknown>" : "";
            var imports = GetImports(node)
                .Distinct()
                .OrderBy(i => i, StringComparer.Ordinal)
                .Where(typeName => typeName is not ("Color" or "DayOfWeek" or "Point")).ToArray();
            if (imports.Contains("DateTime"))
            {
                lines.Add(("import { DateFromISOString } from 'io-ts-types';", null));
                imports = imports.Where(typeName => typeName != "DateTime").ToArray();
            }

            lines.Add(($"\nimport * as common from '../lib/common';\n", null));
            foreach (var external in imports)
            {
                var names = enums.Contains(external) ? $"{external}, {external}Enum"
                    : isModel && modelNames.Contains(external) ? $"{external}, {external}Encoded" : external;
                var module = familyRoots.Contains(external) ? $"unions/{external}" : external;
                lines.Add(($"import {{ {names} }} from './{module}'; // import", null));
            }
            if (parent != null)
            {
                lines.Add(($"import {{ {parentFields}, {parentFields}Encoded }} from './{parent}';", null));
                lines.Add(($"export const {fieldsModel}{annotation} = t.intersection([\n  {parentFields},\n  t.partial({{", null));
            }
            else
            {
                lines.AddRange(GetLocationComment(outDir, node,
                    $"Codec for interface {{@link {className}}}",
                    "@category Codecs"
                ));

                lines.Add(($"export const {className}{annotation} = t.partial({{", null));
            }

            bool importMaxValue = false;
            var interfaceProps = new List<string>();
            var encodedProps = new List<string>();
            var retainedFields = legacyFields.Where(legacyField =>
                fieldsCollector.Fields.All(field => GetName(field) != GetName(legacyField))).ToArray();
            var fields = fieldsCollector.Fields.Concat(retainedFields);
            foreach (var member in fields)
            {
                var name = GetName(member);
                if (name.StartsWith('_')) continue;
                var sb = new StringBuilder($"{name}: ");
                var type = GetType(member);
                var typeName = GetTypeName(type);
                var mixedType = GetMixedType(typeName);
                var initializer = GetInitializer(member);
                var isRequired = initializer != null && !initializer.Value.IsKind(SyntaxKind.NullLiteralExpression);
                if (isRequired)
                {
                    var value = initializer.Value;
                    switch (value.Kind())
                    {
                        case SyntaxKind.ArrayCreationExpression:
                            var sizeExp = ((ArrayCreationExpressionSyntax)value).Type.RankSpecifiers.First().Sizes.First();
                            var size = sizeExp.ToString();
                            var k = 1;
                            if (sizeExp.Kind() == SyntaxKind.MultiplyExpression) {
                                var exp = (BinaryExpressionSyntax)sizeExp;
                                if (exp.Right.Kind() == SyntaxKind.NumericLiteralExpression) {
                                    k = Int32.Parse(exp.Right.ToString());
                                    sizeExp = exp.Left;
                                } else {
                                    k = Int32.Parse(exp.Left.ToString());
                                    sizeExp = exp.Right;
                                }
                            }
                            if (sizeExp.Kind() == SyntaxKind.IdentifierName && !size.StartsWith("MaxValue.")) {
                                var staticName = ((IdentifierNameSyntax)sizeExp).Identifier.ValueText;
                                // WriteLine($"Static {staticName}");
                                // WriteLine(string.Join(",", staticFieldsCollector.Fields.Select(f => GetName(f))?.ToList()));
                                var staticField = staticFieldsCollector.Fields.SingleOrDefault(f => GetName(f) == staticName);
                                if (staticField != null) {
                                    size = $"{Int32.Parse(GetInitializer(staticField)?.Value.ToString()) * k}";
                                }
                            }
                            if (size == "Constants.GamaDataLength") {
                                // TODO: Warning костыль
                                size = "512";
                                // var staticName = ((MemberAccessExpressionSyntax)sizeExp).Name.Identifier.ValueText;
                                // WriteLine($"Static {staticName}");
                                // WriteLine(string.Join(",", staticFieldsCollector.Fields.Select(f => GetName(f))?.ToList()));
                                // var staticField = staticFieldsCollector.Fields.SingleOrDefault(f => GetName(f) == staticName);
                                // if (staticField != null) {
                                //     size = $"{Int32.Parse(GetInitializer(staticField)?.Value.ToString()) * k}";
                                // }

                            }

                            isRequired = typeName != "byte";
                            if (size.StartsWith("MaxValue.")) importMaxValue = true;
                            sb.Append(
                                typeName == "byte"
                                    ? $"new {Common("BufferFromBase64")}('{name}', {size} /* {sizeExp.Kind()} */),"
                                    : $"{Common("XMLArray")}({mixedType}, '{typeName}'),");

                            break;
                        case SyntaxKind.ObjectCreationExpression:
                            var create = (ObjectCreationExpressionSyntax)value;
                            var dateArgs = create.ArgumentList?.Arguments
                                .Select(arg => ((LiteralExpressionSyntax)arg.Expression).Token.Value).ToArray();
                            if (dateArgs is { Length: > 1 } && dateArgs[1] != null &&
                                Type.GetTypeCode(dateArgs[1].GetType()) == TypeCode.Int32)
                            {
                                dateArgs[1] = (int)dateArgs[1] - 1;
                            }

                            var generic = create.Type as GenericNameSyntax;

                            if (generic?.Identifier.ValueText == "List")
                            {
                                sb.Append($"{Common("XMLArray")}({mixedType}, '{typeName}'),");
                                break;
                            }

                            if (generic?.Identifier.ValueText == "Dictionary")
                            {
                                isRequired = false;
                                var valueType = GetMixedType(GetTypeName(generic.TypeArgumentList.Arguments[1]));
//                                 sb.Append($"t.record(t.string, {valueType}),");
                                sb.Append($"t.record({mixedType}, {valueType}),");
                                break;
                            }

                            var dataInitializer = dateArgs != null ? string.Join(", ", dateArgs) : string.Empty;
                            if (typeName == "DateTime")
                                sb.Append($"{Common("withDefault")}({mixedType}, new Date({dataInitializer})),");
                            else
                            {
                                if (mixedType != name) sb.Append($"{mixedType},");
                                else sb.Replace(": ", ",");
                                isRequired = false;
                            }
                            break;
                        case SyntaxKind.CastExpression:
                            var expr = ((CastExpressionSyntax)value).Expression;
                            sb.Append(
                                $"{Common("withDefault")}({mixedType}, {GetDefaultValue(expr.ToString(), typeName)}),");
                            break;
                        default:
                        var defValue = GetDefaultValue(value.ToString(), typeName);
                            if (defValue != "null") {
                                sb.Append(
                                $"{Common("withDefault")}({mixedType}, {GetDefaultValue(value.ToString(), typeName)}),");
                            } else {
                                isRequired = false;
                                sb.Append($"{mixedType},");
                            }
                            break;
                    }
                }
                else
                {
                    switch (type.Kind())
                    {
                        case SyntaxKind.ArrayType:
                            isRequired = typeName != "byte";
                            sb.Append(typeName == "byte"
                                ? $"{Common("Base64")},"
                                : $"{Common("XMLArray")}({mixedType}, '{typeName}'),");
                            break;
                        case SyntaxKind.GenericName:
                            var generic = (GenericNameSyntax)type;
                            switch (generic.Identifier.ValueText)
                            {
                                case "List":
                                    isRequired = true;
                                    sb.Append($"{Common("XMLArray")}({mixedType}, '{typeName}'),");
                                    break;
                                case "Dictionary":
                                    var valueType = GetMixedType(GetTypeName(generic.TypeArgumentList.Arguments[1]));
                                    sb.Append($"t.record({mixedType}, {valueType}),");
//                                     sb.Append($"t.record(t.string, {valueType}),");
                                    break;
                                default:
                                    throw new Exception(
                                        $"Unknown type, {type}: {type.GetLocation().GetLineSpan().Path}:{type.GetLocation().GetLineSpan().StartLinePosition.Line}");
                            }

                            break;
                        default:
                            if (member.Kind() == SyntaxKind.PropertyDeclaration)
                            {
                                var prop = (PropertyDeclarationSyntax)member;
                                var getProp = prop.AccessorList?.Accessors.FirstOrDefault(accessor =>
                                    accessor.Kind() == SyntaxKind.GetAccessorDeclaration);
                                var ret = getProp?.Body?.Statements.OfType<ReturnStatementSyntax>().FirstOrDefault();
                                if (ret != null && ret.Expression.Kind() == SyntaxKind.IdentifierName)
                                {
                                    var privateName = ret.Expression.ToString();
                                    if (privateInits.TryGetValue(privateName, out var value) && value != "null")
                                    {
                                        sb.Append(
                                            $"{Common("withDefault")}({mixedType}, {GetDefaultValue(value, typeName)}),");
                                        isRequired = true;
                                        break;
                                    }
                                }
                            }

                            if (mixedType != name) sb.Append($"{mixedType},");
                            else sb.Replace(": ", ",");
                            break;
                    }
                }

                if (isModel)
                {
                    var prefix = $"{name}{(isRequired ? "" : "?")}: ";
                    interfaceProps.Add(prefix + ModelFieldType(type, false, enums, modelNames));
                    encodedProps.Add(prefix + ModelFieldType(type, true, enums, modelNames));
                }
                else if (type.Kind() == SyntaxKind.IdentifierName &&
                    typeName is not ("Color" or "DayOfWeek" or "Point" or "DateTime"))
                {
                    interfaceProps.Add(
                        $"{name}{(isRequired ? "" : "?")}: {(enums.Contains(typeName) ? $"{typeName}Enum" : typeName)}");
                }

                // The packer reorders required and optional properties. A comment after the
                // comma can move with the next property, so attach it to the field name.
                var identifier = GetIdentifier(member);
                var location = member.SyntaxTree == node.SyntaxTree
                    ? $"#{SourceLine(identifier)}"
                    : SourceLocation(outDir, identifier);
                lines.Add(($"  /* {location} */ {sb}", null));
            }

            if (parent != null)
            {
                lines.Add(($"}})], '{className}Base');\n", null));
                lines.AddRange(GetLocationComment(outDir, node,
                    $"Codec for {{@link {className}}}",
                    "@category Codecs"
                ));
                lines.Add((
                    $"export const {className}: t.Type<{className}, {className}Encoded, unknown> = t.intersection([\n  {className}Base,\n  t.partial({{ '@_xsi:type': t.literal('{className}')}}),\n], '{className}');\n",
                    null));
            }
            else
                lines.Add(($"}}, '{className}');\n", null));

            if (importMaxValue)
            {
                var insertBefore = lines
                    .Where(code => code.line.StartsWith("import {") && code.line.Contains("'./"))
                    .FirstOrDefault(code =>
                        string.Compare(code.line[(code.line.IndexOf("'./", StringComparison.Ordinal) + 3)..],
                            "MaxValue",
                            StringComparison.Ordinal) > 0);

                var index = lines.FindIndex(code => code == insertBefore);
                lines.Insert(index, ("import MaxValue from './MaxValue';", null));
            }

            if (isModel)
            {
                var extends = parent == null ? "" : $" extends {parentFields}";
                var extendsEncoded = parent == null ? "" : $" extends {parentFields}Encoded";
                lines.Add(($"export interface {fieldsModel}{extends} {{ {string.Join("; ", interfaceProps)} }}", null));
                var sameShape = (parent == null || identicalModels.Contains(parent)) && interfaceProps.SequenceEqual(encodedProps);
                if (sameShape) identicalModels.Add(className);
                lines.Add((sameShape
                    ? $"export type {fieldsModel}Encoded = {fieldsModel};"
                    : $"export interface {fieldsModel}Encoded{extendsEncoded} {{ {string.Join("; ", encodedProps)} }}", null));
                if (parent != null)
                {
                    var tag = $"{{ '@_xsi:type'?: '{className}' }}";
                    lines.Add(($"export interface {className} extends {fieldsModel} {tag}", null));
                    lines.Add((sameShape
                        ? $"export type {className}Encoded = {className};"
                        : $"export interface {className}Encoded extends {fieldsModel}Encoded {tag}", null));
                }
            }
            else
                lines.Add(($"export interface {className} extends t.TypeOf<typeof {className}> {{ {string.Join(", ", interfaceProps)} }}\n", null));
            using StreamWriter file = new(Path.Join(outDir, $"{className}.ts"));
            WriteTypeSource(file, outDir, node);
            if (retainedFields.FirstOrDefault()?.Parent is ClassDeclarationSyntax legacyClass)
                WriteTypeSource(file, outDir, legacyClass);
            foreach (var line in AlignComments(lines))
            {
                file.WriteLine(line);
            }

            return imports;
        }

        private static IEnumerable<NamespaceDeclarationSyntax> FindNamespaces(CompilationUnitSyntax root,
            params string[] namespaces)
        {
            return from node in root.Members
                where node.Kind() == SyntaxKind.NamespaceDeclaration
                let ns = (NamespaceDeclarationSyntax)node
                where namespaces.Contains(ns.Name.ToString())
                select ns;
        }

        private static string GetInputType(TypeSyntax type)
        {
            var isArray = false;
            if (type.Kind() == SyntaxKind.ArrayType)
            {
                type = ((ArrayTypeSyntax)type).ElementType;
                isArray = true;
            }

            if (type.Kind() == SyntaxKind.IdentifierName) return $"{type}Enum";
            switch (((PredefinedTypeSyntax)type).Keyword.ValueText)
            {
                case "byte":
                    return isArray ? "number[] | Buffer" : "number";
                case "uint":
                case "int":
                case "ushort":
                    return isArray ? "number[]" : "number";
                case "bool":
                    return isArray ? "boolean[]" : "boolean";
                default:
                    throw new Exception($"Unknown input type: {type}");
            }
        }

        private static SyntaxNode GetParentNode(SyntaxKind kind, SyntaxNode node)
        {
            var parent = node.Parent;
            if (parent == null) return null;
            return parent.IsKind(kind) ? parent : GetParentNode(kind, parent);
        }

        private static string GetValueAssignment(IEnumerable<StatementSyntax> statements, string name,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            if (statements == null) return null;
            var query = from st in statements
                where st.Kind() == SyntaxKind.ExpressionStatement
                let expSt = (ExpressionStatementSyntax)st
                where expSt.Expression.Kind() == SyntaxKind.SimpleAssignmentExpression
                let assign = (AssignmentExpressionSyntax)expSt.Expression
                where assign.Left.Kind() == SyntaxKind.IdentifierName
                let ident = (IdentifierNameSyntax)assign.Left
                where ident.Identifier.ValueText == name
                select assign.Right;

            var last = query.LastOrDefault();
            return last != null ? ParseExpressionStatement(last, parameters, inputs) : null;
        }

        private static IEnumerable<string> GetArrayInitializers(IEnumerable<StatementSyntax> statements, string name,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            if (statements == null) return Enumerable.Empty<string>();
            var writes = statements.OfType<ExpressionStatementSyntax>()
                .Select(st => st.Expression).OfType<AssignmentExpressionSyntax>()
                .Where(a => a.Left is ElementAccessExpressionSyntax index && index.Expression.ToString() == name)
                .ToArray();
            // A sequence of writes can be emitted as an array literal only if every slot is
            // initialized once. Leave sparse or repeated writes to the statement translator.
            var values = new string[writes.Length];
            foreach (var write in writes)
            {
                var index = ((ElementAccessExpressionSyntax)write.Left).ArgumentList.Arguments;
                if (!write.IsKind(SyntaxKind.SimpleAssignmentExpression) || index.Count != 1 ||
                    index[0].Expression is not LiteralExpressionSyntax { Token.Value: int slot } ||
                    slot < 0 || slot >= values.Length || values[slot] != null)
                    throw new NotSupportedException("Sequential array writes");
                values[slot] = ParseExpressionStatement(write.Right, parameters, inputs, false);
            }
            return values;
        }

        private static string MakeArrayInit(ICollection<string> values) =>
            $"[{string.Join(", ", values)}]";

        private static string ParseArrayInitIf(BlockSyntax node, string name, ICollection<string> initials,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            var ifQuery = from st in node.Statements
                where st.Kind() == SyntaxKind.IfStatement
                let ifSt = (IfStatementSyntax)st
                let leftSt =
                    GetArrayInitializers(((BlockSyntax)ifSt.Statement).Statements, name, parameters,
                            inputs)
                        .ToArray()
                let rightSt = GetArrayInitializers(((BlockSyntax)ifSt.Else?.Statement)?.Statements,
                    name,
                    parameters, inputs).ToArray()
                where leftSt.Length > 0
                select (ifSt.Condition, leftSt, rightSt);
            var ternary = ifQuery.FirstOrDefault();
            if (ternary.leftSt != null)
            {
                string cond;
                if (ternary.Condition.Kind() == SyntaxKind.IdentifierName)
                {
                    var ident = (IdentifierNameSyntax)ternary.Condition;
                    var identName = ident.Identifier.ValueText;
                    CheckInput(identName, parameters, inputs);
                    cond = identName;
                }
                else if (ternary.Condition is BinaryExpressionSyntax binC)
                {
                    var leftC = ParseExpressionStatement(binC.Left, parameters, inputs, false);
                    var rightC = ParseExpressionStatement(binC.Right, parameters, inputs, false);
                    cond = $"{leftC} {binC.OperatorToken} {rightC}";
                }
                else
                {
                    cond = ParseExpressionStatement(ternary.Condition, parameters, inputs);
                    // throw new Exception("Unknown condition");
                }

                if ((initials == null || initials.Count == 0) && ternary.rightSt.Length == 0)
                    initials = ternary.leftSt.Select(_ => "0").ToArray();

                return
                    $"({cond} ? {MakeArrayInit(ternary.leftSt)} : {MakeArrayInit(ternary.rightSt.Length > 0 ? ternary.rightSt : initials)})";
            }

            return null;
        }

        private static string ParseValueInitIf(BlockSyntax node, string name, string initial,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            var query = from st in node.Statements
                where st.Kind() == SyntaxKind.IfStatement
                let ifSt = (IfStatementSyntax)st
                let leftSt = GetValueAssignment(((BlockSyntax)ifSt.Statement).Statements, name, parameters, inputs)
                let rightSt = GetValueAssignment(((BlockSyntax)ifSt.Else?.Statement)?.Statements, name, parameters,
                    inputs)
                where !string.IsNullOrEmpty(leftSt)
                select (ifSt.Condition, leftSt, rightSt);
            var ternary = query.FirstOrDefault();
            if (ternary.leftSt != null)
            {
                string cond;
                if (ternary.Condition.Kind() == SyntaxKind.IdentifierName)
                {
                    var ident = (IdentifierNameSyntax)ternary.Condition;
                    var identName = ident.Identifier.ValueText;
                    CheckInput(identName, parameters, inputs);
                    cond = identName;
                }
                else if (ternary.Condition is BinaryExpressionSyntax binC)
                {
                    var leftC = ParseExpressionStatement(binC.Left, parameters, inputs, false);
                    var rightC = ParseExpressionStatement(binC.Right, parameters, inputs, false);
                    cond = $"{leftC} {binC.OperatorToken} {rightC}";
                }
                else
                {
                    cond = ParseExpressionStatement(ternary.Condition, parameters, inputs);
                }

                return
                    $"({cond} ? {ternary.leftSt} : {ternary.rightSt ?? initial})";
            }

            return initial;
        }


        private static ExpressionSyntax StaticLiteral(TypeDeclarationSyntax owner, string name)
        {
            var value = owner?.Members.OfType<FieldDeclarationSyntax>()
                .Where(field => IsStatic(field.Modifiers) || IsConst(field.Modifiers))
                .SelectMany(field => field.Declaration.Variables)
                .SingleOrDefault(variable => variable.Identifier.ValueText == name)?.Initializer?.Value;
            return value is LiteralExpressionSyntax || value is ArrayCreationExpressionSyntax
                { Initializer: not null } array && array.Type.ElementType.ToString() == "byte" &&
                array.Initializer.Expressions.All(e => e.IsKind(SyntaxKind.NumericLiteralExpression)) ? value : null;
        }

        private static string ParseExpressionStatement(ExpressionSyntax node,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs,
            bool skipRightShift = true) =>
            TrimParentheses(ParseExpressionStatementImpl(node, parameters, inputs, skipRightShift));

        private static string ParseExpressionStatementImpl(ExpressionSyntax node,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs, bool skipRightShift)
        {
            switch (node.Kind())
            {
                case SyntaxKind.CastExpression:
                    return ParseExpressionStatementImpl(((CastExpressionSyntax)node).Expression, parameters, inputs,
                        skipRightShift);
                case SyntaxKind.ParenthesizedExpression:
                    return
                        $"({ParseExpressionStatementImpl(((ParenthesizedExpressionSyntax)node).Expression, parameters, inputs, skipRightShift)})";
                case SyntaxKind.RightShiftExpression:
                    var left = ParseExpressionStatementImpl(((BinaryExpressionSyntax)node).Left, parameters, inputs,
                        skipRightShift);
                    var right = ParseExpressionStatementImpl(((BinaryExpressionSyntax)node).Right, parameters, inputs,
                        skipRightShift);
                    return skipRightShift && right == "16" ? left : $"{left} >>> {right}";
                case SyntaxKind.SimpleMemberAccessExpression:
                    var memberAccess = (MemberAccessExpressionSyntax)node;
                    var memberExp = memberAccess.Expression.ToString();
                    var value = node.ToString();
                    return value switch
                    {
                        "byte.MaxValue" => "255",
                        "ushort.MaxValue" => "65535",
                        _ => IsAddressMapping(memberExp) || memberExp == "MaxValueInfo"
                            ? value
                            : $"{memberExp}Enum.{memberAccess.Name}"
                    };

                case SyntaxKind.AddExpression:
                case SyntaxKind.MultiplyExpression:
                case SyntaxKind.DivideExpression:
                case SyntaxKind.SubtractExpression:
                case SyntaxKind.ModuloExpression:
                case SyntaxKind.LeftShiftExpression:
                case SyntaxKind.BitwiseOrExpression:
                case SyntaxKind.BitwiseAndExpression:
                case SyntaxKind.NotEqualsExpression:
                case SyntaxKind.EqualsExpression:
                    var bin = (BinaryExpressionSyntax)node;
                    var sign = bin.OperatorToken.ValueText; // GetOperationSign(node.Kind());
                    var leftV = ParseExpressionStatementImpl(bin.Left, parameters, inputs, skipRightShift);
                    var rightV = ParseExpressionStatementImpl(bin.Right, parameters, inputs, skipRightShift);
                    switch (sign)
                    {
                        case "/" when rightV == "256":
                            sign = ">>>";
                            rightV = "8";
                            break;
                        case "!=":
                            sign = "!==";
                            break;
                        case "==":
                            sign = "===";
                            break;
                    }

                    return $"{leftV} {sign} {rightV}";

                case SyntaxKind.IdentifierName:
                    var identifier = (IdentifierNameSyntax)node;
                    var name = identifier.Identifier.ValueText;
                    var input = parameters.SingleOrDefault(p => p.Identifier.ValueText == name);
                    if (input == null)
                    {
                        if (GetParentNode(SyntaxKind.Block, node) is not BlockSyntax)
                            throw new Exception($"Unknown parameters: {node}");
                        var local = node.Ancestors().OfType<BlockSyntax>().SelectMany(scope => scope.Statements
                            .OfType<LocalDeclarationStatementSyntax>().SelectMany(st => st.Declaration.Variables))
                            .FirstOrDefault(decl => decl.Identifier.ValueText == name && decl.SpanStart < node.SpanStart);
                        if (local == null)
                        {
                            var initial = StaticLiteral(node.FirstAncestorOrSelf<ClassDeclarationSyntax>(), name);
                            if (initial != null)
                                return ParseExpressionStatementImpl(initial, parameters, inputs, skipRightShift);
                            throw new Exception($"Unknown value: {name}");
                        }

                        var initializer = local.Initializer;

                        var res = initializer == null
                            ? null
                            : ParseExpressionStatementImpl(initializer.Value, parameters, inputs, skipRightShift);
                        var type = ((VariableDeclarationSyntax)initializer?.Parent?.Parent)?.Type;
                        return (res is null or "null") && type?.Kind() == SyntaxKind.ArrayType
                            ? ParseArrayInitIf(local.FirstAncestorOrSelf<BlockSyntax>(), name, null, parameters, inputs)
                            : res;
                    }
                    else
                    {
                        CheckInput(name, parameters, inputs);
                    }

                    return name;
                case SyntaxKind.NumericLiteralExpression:
                    return node.ToString().TrimEnd('u').TrimEnd('f');
                case SyntaxKind.FalseLiteralExpression:
                case SyntaxKind.TrueLiteralExpression:
                case SyntaxKind.NullLiteralExpression:
                    return node.ToString();
                case SyntaxKind.ArrayCreationExpression:
                    var arrayExp = (ArrayCreationExpressionSyntax)node;
                    ICollection<string> initials;
                    if (arrayExp.Type.ElementType.ToString() != "byte" || arrayExp.Initializer == null)
                    {
                        var variable = ((VariableDeclaratorSyntax)GetParentNode(SyntaxKind.VariableDeclarator, node))
                            .Identifier.ValueText;
                        var block = (BlockSyntax)GetParentNode(SyntaxKind.Block, node);
                        initials = GetArrayInitializers(block.Statements, variable, parameters, inputs).ToArray();

                        var ifInit = ParseArrayInitIf(block, variable, initials, parameters, inputs);
                        if (ifInit != null) return ifInit;

                        var onlyDeclarations = block.Statements.Count(st =>
                            st.Kind() != SyntaxKind.LocalDeclarationStatement &&
                            st.Kind() != SyntaxKind.ReturnStatement) == 0;
                        if (onlyDeclarations)
                            return $"Buffer.alloc({ParseExpressionStatement(arrayExp.Type.RankSpecifiers[0].Sizes.Single(), parameters, inputs)})";

                        var switchQuery = from st in block.Statements
                            where st.Kind() == SyntaxKind.SwitchStatement
                            let swStat = (SwitchStatementSyntax)st
                            let exp = ParseExpressionStatement(swStat.Expression, parameters, inputs, false)
                            from section in swStat.Sections
                            let conditions = section.Labels.Where(label => label.Kind() == SyntaxKind.CaseSwitchLabel)
                                .Select(label => (CaseSwitchLabelSyntax)label)
                                .Select(sw => ParseExpressionStatement(sw.Value, parameters, inputs)).ToArray()
                            let initializers = GetArrayInitializers(section.Statements, variable, parameters, inputs)
                                .ToArray()
                            select (exp, conditions, initializers);
                        var switches = switchQuery.ToArray();
                        var makeConditions =
                            new Func<(string exp, string[] conditions, string[] initializers), string>(sw =>
                                string.Join(" || ", sw.Item2.Select(cond => $"{sw.Item1} === {cond}")));
                        if (switches.Length > 0)
                        {
                            var last = switches.Last();
                            var ss = switches.TakeWhile(sw => sw.conditions.Length != 0);
                            var r = string.Join(" : ",
                                ss.Select(s => $"{makeConditions(s)} ? {MakeArrayInit(s.initializers)}"));
                            var d = last.conditions.Length == 0
                                ? MakeArrayInit(last.initializers)
                                : MakeArrayInit(last.initializers.Select(_ => "0").ToArray());
                            var res = $"{r} : {d}";
                            return res;
                        }
                    }
                    else
                    {
                        initials = arrayExp.Initializer.Expressions.Select(exp =>
                            ParseExpressionStatement(exp, parameters, inputs, false)).ToArray();
                    }


                    if (initials.Count == 0)
                    {
                        // var block = (BlockSyntax)GetParentNode(SyntaxKind.Block, node);
                        throw new Exception("Unknown array initialization");
                    }

                    return MakeArrayInit(initials);

                case SyntaxKind.ConditionalExpression:
                    var conditional = (ConditionalExpressionSyntax)node;
                    return
                        $"{ParseExpressionStatement(conditional.Condition, parameters, inputs)} ? {ParseExpressionStatement(conditional.WhenTrue, parameters, inputs)} : {ParseExpressionStatement(conditional.WhenFalse, parameters, inputs)}";

                case SyntaxKind.BitwiseNotExpression:
                    return $"~({ParseExpressionStatement(((PrefixUnaryExpressionSyntax)node).Operand, parameters, inputs)})";

                case SyntaxKind.LogicalNotExpression:
                    var not = (PrefixUnaryExpressionSyntax)node;
                    return $"!{ParseExpressionStatement(not.Operand, parameters, inputs)}";

                case SyntaxKind.ElementAccessExpression:
                    // Local arrays may already have been mutated earlier in the method.
                    throw new NotSupportedException($"Indexed operand: {node}");

                case SyntaxKind.InvocationExpression:
                    var inv = (InvocationExpressionSyntax)node;
                    return inv.Expression.ToString() switch
                    {
                        "Math.Abs" =>
                            $"Math.abs({ParseExpressionStatement(inv.ArgumentList.Arguments.First().Expression, parameters, inputs)})",
                        _ => throw new Exception($"Not implemented: {inv.Expression}")
                    };

                default:
                    throw new Exception($"Unknown param: {node}");
            }
        }

        private static void CheckInput(string name,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            if (!inputs.Exists(input => input.Identifier.ValueText == name))
            {
                var param = parameters.SingleOrDefault(param => param.Identifier.ValueText == name);
                if (param != null) inputs.Add(param);
            }
        }

        private static ICollection<string> GenGetter(MethodDeclarationSyntax method,
            IReadOnlyDictionary<string, int> dict, string name)
        {
            var lines = new List<string>();
            var ret = method.Body?.Statements.Where(st => st.Kind() == SyntaxKind.ReturnStatement)
                .Select(st => (ReturnStatementSyntax)st)
                .SingleOrDefault();
            if (ret == null || ret.Expression?.Kind() != SyntaxKind.ObjectCreationExpression)
                throw new Exception("Invalid method");
            var argList = ((ObjectCreationExpressionSyntax)ret.Expression).ArgumentList;
            if (argList?.Arguments.Count != 14) throw new Exception($"Unknown return type: {name}");
            // WriteLine($"<<< {name}");

            var parameters = method.ParameterList.Parameters;
            var inputs = new List<ParameterSyntax>();

            var arguments = argList.Arguments.ToArray();
            var routing = new SetterBody(method);
            var destination = routing.RoutingArgument(arguments[2], inputs);
            var deviceType = routing.RoutingArgument(arguments[3], inputs);
            var port = routing.RoutingArgument(arguments[4], inputs);
            var rcvIndex = routing.RoutingArgument(arguments[5], inputs);
            var size = ParseExpressionStatement(arguments[11].Expression, parameters, inputs);
            var setup = new List<string>();
            var optionalSelectors = new HashSet<string>();
            var address = GetRequestAddress(method, arguments[6], arguments[7], inputs, setup,
                arguments[11], ref size, optionalSelectors);

            var iSize = dict != null && dict.ContainsKey(size) ? dict[size] : 0;
            if (iSize == 0) int.TryParse(size, out iSize);
            var isNumber = iSize is 1 or 2 or 4;

            lines.Add($"  async {name}(");
            lines.AddRange(inputs.Select(param =>
                $"    {param.Identifier.ValueText}{(optionalSelectors.Contains(param.Identifier.ValueText) ? "?" : "")}: {routing.RoutingInputType(param)},"));

            lines.Add($"  ): Promise<{(isNumber ? "number" : "Buffer")}> {{");
            // lines.Add("    this.checkConnection();");
            lines.AddRange(setup);
            lines.Add($"    const req = new Request({size}, '{name}');");
            if (destination != "0") lines.Add($"    req.destination = {destination};");
            if (deviceType != "0") lines.Add($"    req.deviceType = {deviceType};");
            if (port != "0") lines.Add($"    req.port = {port};");
            if (rcvIndex != "0") lines.Add($"    req.rcvIndex = {rcvIndex};");
            lines.Add($"    req.address = {address};");

            lines.Add(isNumber
                ? "    return decodeUIntLE(await this.connection.send(req));"
                : "    return (await this.connection.send(req)).data;");
            lines.Add("  }");

            return lines;
        }

        private static SeparatedSyntaxList<ArgumentSyntax> GetArguments(
            BlockSyntax node, string functionName) => (from st in node.Statements
            where st.Kind() == SyntaxKind.ExpressionStatement
            let exprStat = (ExpressionStatementSyntax)st
            where exprStat.Expression.Kind() == SyntaxKind.InvocationExpression
            let expr = (InvocationExpressionSyntax)exprStat.Expression
            where expr.Expression.Kind() == SyntaxKind.IdentifierName
            let ident = (IdentifierNameSyntax)expr.Expression
            where ident.Identifier.ValueText == functionName
            select expr.ArgumentList.Arguments).SingleOrDefault();

        private static string FindPatchDataWithoutUnLockCodes(BlockSyntax node,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            var args = GetArguments(node, "PatchDataWithoutUnLockCodes");
            if (args.Count != 3) return null;
            var size = ParseExpressionStatement(args[1].Expression, parameters, inputs);
            var valueExp = args[2].Expression;
            var value = ParseExpressionStatement(valueExp, parameters, inputs);
            if ((value == null || int.TryParse(value, out _)) && valueExp.Kind() == SyntaxKind.IdentifierName)
            {
                var name = ((IdentifierNameSyntax)valueExp).Identifier.ValueText;
                if (parameters.All(param => param.Identifier.ValueText != name))
                    value = GetValueAssignment(node.Statements, name, parameters, inputs) ??
                            ParseValueInitIf(node, name, value ?? "0", parameters, inputs);
            }

            return $"encodeUIntLE({value}, {size})";
        }

        private static string FindPatchBytesWithoutUnlockCodes(BlockSyntax node,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            var args = GetArguments(node, "PatchBytesWithoutUnlockCodes");
            return args.Count != 3 ? null : ParseExpressionStatement(args[1].Expression, parameters, inputs);
        }

        private static string FindMakeOutDeviceBytes(BlockSyntax node,
            SeparatedSyntaxList<ParameterSyntax> parameters, List<ParameterSyntax> inputs)
        {
            var collector = new InvocationsCollector();
            collector.Visit(node);
            var query = from expr in collector.Invocations
                where expr.Expression.Kind() == SyntaxKind.IdentifierName
                let ident = (IdentifierNameSyntax)expr.Expression
                where ident.Identifier.ValueText == "MakeOutDeviceBytes"
                select expr;
            var invocations = query.ToArray();
            if (invocations.Length == 0) return null;
            if (invocations.Length > 1)
                throw new Exception("To many invocations of MakeOutDeviceBytes");
            var args = invocations.First().ArgumentList.Arguments;
            var outDeviceAddress = ParseExpressionStatement(args[0].Expression, parameters, inputs);
            var baudType = ParseExpressionStatement(args[1].Expression, parameters, inputs);
            var otherDeviceProtocol = ParseExpressionStatement(args[2].Expression, parameters, inputs);
            if (otherDeviceProtocol == "deviceMode") throw new Exception("Not implemented");
            return $"makeOutDeviceBytes({outDeviceAddress}, {baudType}, {otherDeviceProtocol})";
        }


        private static ICollection<string> GenSetter(MethodDeclarationSyntax method, string name)
        {
            var lines = new List<string>();
            var ret = method.Body?.Statements.Where(st => st.Kind() == SyntaxKind.ReturnStatement)
                .Select(st => (ReturnStatementSyntax)st)
                .SingleOrDefault();
            if (ret?.Expression is not ObjectCreationExpressionSyntax) throw new Exception("Invalid write request");
            var argList = ((ObjectCreationExpressionSyntax)ret.Expression).ArgumentList;
            if (argList?.Arguments.Count != 16) throw new Exception($"Unknown return type: {name}");
            // WriteLine($">>> {name}");

            var parameters = method.ParameterList.Parameters;
            var inputs = new List<ParameterSyntax>();
            var arguments = argList.Arguments.ToArray();
            var routing = new SetterBody(method);
            var destination = routing.RoutingArgument(arguments[2], inputs);
            var deviceType = routing.RoutingArgument(arguments[3], inputs);
            var port = routing.RoutingArgument(arguments[4], inputs);
            var rcvIndex = routing.RoutingArgument(arguments[5], inputs);
            var broadcast = ParseExpressionStatement(arguments[11].Expression, parameters, inputs);
            var data = FindPatchDataWithoutUnLockCodes(method.Body, parameters, inputs)
                       ?? FindMakeOutDeviceBytes(method.Body, parameters, inputs);
            var value = string.IsNullOrEmpty(data)
                ? FindPatchBytesWithoutUnlockCodes(method.Body, parameters, inputs) ??
                  ParseExpressionStatement(arguments[12].Expression, parameters, inputs)
                : "$data";
            var size = UsesAssignedPayloadLength(method, arguments[12].Expression, arguments[13].Expression)
                ? $"{value}.length" : ParseExpressionStatement(arguments[13].Expression, parameters, inputs);
            var setup = new List<string>();
            var address = GetRequestAddress(method, arguments[6], arguments[7], inputs, setup, null, ref size);

            // Session and Connection supply the port, timeout, tag and lifecycle callbacks.
            var transport = new[] { 0, 9, 10, 14, 15 }.Select(i => arguments[i].Expression.ToString());
            var usedNames = method.Body.DescendantNodes().OfType<IdentifierNameSyntax>()
                .Select(id => id.Identifier.ValueText).ToHashSet();
            var skipped = parameters.Where(p => usedNames.Contains(p.Identifier.ValueText) &&
                !transport.Contains(p.Identifier.ValueText) && !inputs.Contains(p)).ToArray();
            if (skipped.Length != 0)
                throw new Exception($"Unused parameters: {string.Join(", ", skipped.Select(p => p.ToString()))}");

            lines.Add($"  async {name}(");
            lines.AddRange(inputs.Select(param =>
                $"    {param.Identifier.ValueText}: {routing.RoutingInputType(param)},"));

            lines.Add("  ): Promise<void> {");
            // lines.Add("    this.checkConnection();");
            if (value == "null") throw new Exception("Unknown array");
            if (!string.IsNullOrEmpty(data)) lines.Add($"    const $data = {data};");
            if ((data == null || parameters.Any(p => p.Identifier.Text == size)) &&
                     size != $"{value}.length" && !size.EndsWith(".Length") && !value.Contains("Buffer.alloc") &&
                     !value.StartsWith("[") &&
                     !value.StartsWith("(") && !value.Contains('?'))
                lines.Add(
                    $"    if ({value}.length !== {size}) throw new TypeError(`Invalid buffer size: ${{{value}.length}}`);");
            lines.AddRange(setup);
            lines.Add($"    const req = new Request({value}, {broadcast}, '{name}');");
            if (destination != "0") lines.Add($"    req.destination = {destination};");
            if (deviceType != "0") lines.Add($"    req.deviceType = {deviceType};");
            if (port != "0") lines.Add($"    req.port = {port};");
            if (rcvIndex != "0") lines.Add($"    req.rcvIndex = {rcvIndex};");
            lines.Add($"    req.address = {address};");

            lines.Add("    await this.connection.send(req);");
            lines.Add("  }");

            return lines;
        }

        private static void GenApi(string outDir, ClassDeclarationSyntax node,
            IReadOnlyDictionary<string, int> dict, ClassDeclarationSyntax fallback)
        {
            var localImports = new List<string>
            {
                "import AddressMapping from './AddressMapping';",
                "import MaxValueInfo from './MaxValueInfo';",
                "import { BaudRateTypeEnum } from './BaudRateType';"
            };

            var lines = new List<string>(GetLocationComment(outDir, node).Select(code => code.line))
            {
                "import { Buffer } from 'buffer';",
                "import { Duplex } from 'stream';\n",
                "import { Connection, decodeUIntLE, encodeUIntLE, Request, Session } from '@novastar/codec';\n",
                @"const makeOutDeviceBytes = (
  outDeviceAddress: number,
  baudRate: BaudRateTypeEnum,
  otherDeviceProtocol?: number[] | Buffer
): Buffer => {
  if (!otherDeviceProtocol || otherDeviceProtocol.length === 0)
    throw new TypeError('Invalid argument');
  const data = Buffer.alloc(
    AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy + otherDeviceProtocol.length
  );
  data[0] = outDeviceAddress;
  data[1] = baudRate;
  const src = Buffer.isBuffer(otherDeviceProtocol) ? otherDeviceProtocol : Buffer.from(otherDeviceProtocol);
  src.copy(data, AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy)
  return data;
};
",
                @"export default class SessionAPI<S extends Duplex> implements Session<S> {
  constructor(readonly connection: Connection<S>) {}

  get isConnected(): boolean {
    return this.connection.isConnected;
  }

  close(): boolean {
    if (!this.connection.isConnected) return false;
    this.connection.close();
    return true;
  }

  pushTimeout(timeout: number): void {
    if (timeout <= 0) throw new TypeError('Invalid timeout');
    this.#timeouts.push(this.connection.timeout);
    this.connection.timeout = timeout;
  }

  popTimeout(): number {
    const timeout = this.#timeouts.pop();
    if (timeout) {
      this.connection.timeout = timeout;
    }
    return timeout ?? this.connection.timeout;
  }

  #timeouts: number[] = [];
"
            };

            var overloads = new Dictionary<string, int>();
            static IEnumerable<(MethodDeclarationSyntax method, bool isSetter)> RequestMethods(ClassDeclarationSyntax source) =>
                from method in source.Members.OfType<MethodDeclarationSyntax>()
                where IsPublic(method.Modifiers) && IsStatic(method.Modifiers) && method.Body != null &&
                      method.ReturnType is IdentifierNameSyntax
                let retTypeName = ((IdentifierNameSyntax)method.ReturnType).Identifier.ValueText
                where retTypeName is "PackageRequestReadData" or "PackageRequestWriteData"
                select (method, retTypeName == "PackageRequestWriteData");

            var current = RequestMethods(node).ToArray();
            var currentNames = current.Select(item => item.method.Identifier.ValueText).ToHashSet();
            var retainedMethods = RequestMethods(fallback).Where(item =>
                !currentNames.Contains(item.method.Identifier.ValueText)).ToArray();
            var unrecognized = 0;
            var errs = new List<string>();
            foreach (var (method, isSetter) in current.Concat(retainedMethods))
            {
                var original = method.Identifier.ValueText;
                var overload = overloads.GetValueOrDefault(original);
                overloads[original] = overload + 1;
                var name = overload == 0 ? original : $"{original}_{overload}";

                void AddMethod(IEnumerable<string> code)
                {
                    lines.Add($"\n  // Source: {SourceLocation(outDir, method.Identifier)} ({node.Identifier.ValueText}.{original})");
                    if (method.SyntaxTree == fallback.SyntaxTree)
                        lines.Add("  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */");
                    lines.AddRange(code);
                }

                try
                {
                    AddMethod(isSetter ? GenSetter(method, name) : GenGetter(method, dict, name));
                }
                catch (Exception err)
                {
                    string reason = err.Message;
                    if (isSetter && TryGenSetterBody(method, name, out var converted, out reason))
                    {
                        AddMethod(converted);
                        continue;
                    }
                    WriteLine($"***** {name} => {reason}");
                    unrecognized++;
                    errs.Add(reason);
                    AddMethod(new[] { $"  {name} = (): void => {{ throw new TypeError('Not implemented'); }};" });
                }
            }

            var groups = from err in errs
                let pos = err.IndexOf(':')
                         group err by err[..(pos == -1 ? err.Length : pos)]
                into grp
                select new { err = grp.Key, count = grp.Count() };
            foreach (var grp in groups.OrderByDescending(g => g.count))
            {
                WriteLine($"{grp.err} => {grp.count}");
            }

            var total = overloads.Values.Sum();
            WriteLine($"GenSession: {total - unrecognized}/{total} methods generated, {unrecognized} unsupported");

            lines.Add("}");

            var index = lines.FindLastIndex(line => line.StartsWith("import ")) + 1;
            if (lines.Any(line => line.Contains("AddressMappingScanner.")))
                localImports.Add("import AddressMappingScanner from './AddressMappingScanner';");
            if (lines.Any(line => line.Contains("setterPayload.")))
                localImports.Add("import * as setterPayload from '../lib/common/setterPayload';");
            var regex = new Regex(@"\b(\w+)Enum\b");
            localImports.AddRange(lines.Where(line => !line.TrimStart().StartsWith("//")).SelectMany(line => regex.Matches(line)).Select(match => match.Groups[1].Value)
                .Where(type => !string.IsNullOrEmpty(type))
                .Select(type => $"import {{ {type}Enum }} from './{type}';"));
            localImports.Sort((a, b) =>
                string.Compare(a, a.IndexOf('\''), b, b.IndexOf('\''), 255, StringComparison.Ordinal));
            localImports.Add("");
            lines.InsertRange(index, localImports.Distinct());
            using StreamWriter file = new(Path.Join(outDir, $"Session.ts"));
            WriteTypeSource(file, outDir, node);
            if (retainedMethods.Length > 0) WriteTypeSource(file, outDir, fallback);
            file.WriteLine(@"// noinspection JSUnusedGlobalSymbols");
            file.WriteLine(@"/* eslint-disable camelcase,no-bitwise,class-methods-use-this,no-nested-ternary */");
            foreach (var line in lines)
            {
                file.WriteLine(line);
            }
        }

        private static CompilationUnitSyntax ReadLegacySource(string rootDir, string filename)
        {
            var path = Path.Combine(rootDir, "src", "legacy", filename);
            return CSharpSyntaxTree.ParseText(File.ReadAllText(path), path: path).GetCompilationUnitRoot();
        }

        public static int Main(string[] args)
        {
            if (args.Length < 3)
            {
                Error.WriteLine("Directories not specified [source out common]");
                return -1;
            }

            var currentDir = AppDomain.CurrentDomain.BaseDirectory;
            var rootDir = Directory.GetParent(currentDir)?.Parent?.Parent?.Parent?.FullName ?? currentDir;
            var argIndex = args[0].Contains("gen.dll") ? 1 : 0;
            var srcDir = Path.Combine(rootDir, args[argIndex]);
            var outDir = Path.Combine(rootDir, args[argIndex + 1]);
            var commonDir = Path.Combine(rootDir, args[argIndex + 2]);
            var apiDir = Path.Combine(outDir, "api");
            if (!Directory.Exists(srcDir) || !Directory.Exists(commonDir))
            {
                Error.WriteLine($"Unknown directory {srcDir}");
                return -1;
            }

            if (!Directory.Exists(outDir)) Directory.CreateDirectory(outDir);
            if (!Directory.Exists(apiDir)) Directory.CreateDirectory(apiDir);
            var files = Directory.GetFiles(srcDir, "*.cs");
            // WriteLine($"Source: {srcDir}, {files.Length}");
            if (files.Length == 0)
            {
                Error.WriteLine("No source files found");
                return -1;
            }

            var classesCollector = new ClassesCollector();
            var enumsCollector = new EnumsCollector();
            foreach (var file in files)
            {
                var source = File.ReadAllText(file);
                var tree = CSharpSyntaxTree.ParseText(source, null, file);
                var root = tree.GetCompilationUnitRoot();
                classesCollector.Visit(root);
                enumsCollector.Visit(root);
            }

            var addressMapping = classesCollector.Classes.OfType<ClassDeclarationSyntax>()
                .SingleOrDefault(c => c.Identifier.ValueText == "AddressMapping");
            var parser = classesCollector.Classes.OfType<ClassDeclarationSyntax>()
                .SingleOrDefault(c => c.Identifier.ValueText == "TGProtocolParser");
            if (addressMapping != null && parser != null)
            {
                var legacy = ReadLegacySource(rootDir, "TGProtocol.cs.txt").Members.OfType<ClassDeclarationSyntax>().ToArray();
                var legacyAddresses = legacy.Single(c => c.Identifier.ValueText == "AddressMapping");
                var legacyParser = legacy.Single(c => c.Identifier.ValueText == "TGProtocolParser");
                var addresses = GenConstEnum(outDir, addressMapping, true, legacyAddresses);
                SetterBody.RegisterTypes(enumsCollector.Enums, classesCollector.Classes);
                GenApi(outDir, parser, addresses, legacyParser);
            }

            var index = new SortedSet<string> { "Session" };
            var legacyModels = ReadLegacySource(rootDir, "Models.cs.txt");
            var legacyEnums = legacyModels.Members.OfType<EnumDeclarationSyntax>().ToDictionary(node => node.Identifier.ValueText);
            var enumNodes = enumsCollector.Enums.Concat(legacyEnums.Values).DistinctBy(node => node.Identifier.ValueText).ToArray();
            var enums = enumNodes.Select(item => item.Identifier.ValueText != "OldChipType" ? item.Identifier.ValueText : "ChipType").ToArray();
            var emittedTypes = new HashSet<string>(enums) { "AddressMapping" };

            // The Chip plug-ins also define some XML models from the DataClass assembly.
            // Resolve those names to the serialization declarations, independently of directory order.
            static IOrderedEnumerable<TypeDeclarationSyntax> OrderModels(IEnumerable<TypeDeclarationSyntax> nodes) =>
                nodes.OrderByDescending(node => Path.GetFileName(node.SyntaxTree.FilePath) == "Nova.LCT.GigabitSystem.DataClass.decompiled.cs")
                    .ThenBy(node => node.SyntaxTree.FilePath, StringComparer.Ordinal)
                    .ThenBy(node => node.SpanStart);

            var serializable = OrderModels(classesCollector.SerializableClasses).ToArray();
            var candidates = OrderModels(classesCollector.Classes.Where(node => node.BaseList != null)).ToArray();
            var parents = new Dictionary<string, string>();
            var familyRoots = new HashSet<string>();
            var map = new Dictionary<string, ICollection<string>>();
            var derived = new List<TypeDeclarationSyntax>();
            // Discover the complete hierarchy before emitting a model or one of its field types.
            for (var level = serializable.Select(node => node.Identifier.ValueText).ToHashSet(); level.Count > 0;)
            {
                var next = new HashSet<string>();
                foreach (var node in candidates)
                {
                    var parent = GetBaseTypes(node).FirstOrDefault(level.Contains);
                    var name = node.Identifier.ValueText;
                    if (parent == null || !parents.TryAdd(name, parent)) continue;
                    derived.Add(node);
                    next.Add(name);
                    if (!map.TryGetValue(parent, out var members))
                    {
                        familyRoots.Add(parent);
                        map[parent] = members = new SortedSet<string>(StringComparer.Ordinal);
                    }
                    members.Add(name);
                    map[name] = members;
                }
                level = next;
            }

            var modelNames = map.Keys.ToHashSet();
            var identicalModels = new HashSet<string>();
            var knownClasses = serializable.Concat(derived).ToArray();
            var knownNames = knownClasses.Select(node => node.Identifier.ValueText).ToHashSet();
            var legacyClasses = legacyModels.Members.OfType<ClassDeclarationSyntax>()
                .ToDictionary(node => node.Identifier.ValueText);
            void GenDeepType(TypeDeclarationSyntax node)
            {
                var typeName = node.Identifier.ValueText;
                if (!emittedTypes.Add(typeName)) return;
                if (!modelNames.Contains(typeName)) index.Add(typeName);
                var legacyFields = legacyClasses.GetValueOrDefault(typeName)?.Members ?? default;
                var imports = GenType(outDir, node, parents, familyRoots, modelNames, identicalModels, enums, legacyFields);
                foreach (var extra in imports)
                {
                    if (knownNames.Contains(extra) || emittedTypes.Contains(extra)) continue;
                    var found = classesCollector.Classes.SingleOrDefault(item => item.Identifier.ValueText == extra);
                    if (found == null) WriteLine($"WARNING: Type {extra} not found");
                    else GenDeepType(found);
                }
            }

            foreach (var node in enumNodes)
            {
                var catalog = node.Identifier.ValueText == "OldChipType"
                    ? ReadChipCatalog(Path.Combine(rootDir, "dll", "ChipUsed.config"), classesCollector.Classes,
                        node.Members.Select(m => m.Identifier.ValueText))
                    : null;
                GenEnum(outDir, node, legacyEnums.GetValueOrDefault(node.Identifier.ValueText), catalog);
                index.Add(node.Identifier.ValueText);
            }

            foreach (var node in knownClasses) GenDeepType(node);

            if (familyRoots.Count > 0)
            {
                var unionDir = Path.Join(outDir, "unions");
                if (!Directory.Exists(unionDir)) Directory.CreateDirectory(unionDir);
                using StreamWriter unionsFile = new(Path.Join(unionDir, "index.ts"));
                WriteGeneratorSource(unionsFile, unionDir);
                index.Add("unions");
                foreach (var key in familyRoots.OrderBy(name => name, StringComparer.Ordinal))
                {
                    var members = map[key];
                    unionsFile.WriteLine($"export * from './{key}';");
                    using StreamWriter family = new(Path.Join(unionDir, $"{key}.ts"));
                    var baseType = Path.Join(outDir, $"{key}.ts");
                    family.WriteLine($"// Source: {SourcePath(unionDir, baseType)} (base type and its subtypes)");
                    family.WriteLine("import type * as t from 'io-ts';");
                    family.WriteLine("import { xmlSubtypeUnion, type XMLSubtype, type XMLSubtypeOutput } from '../../lib/common';");
                    family.WriteLine($"import {{ {key} as Base }} from '../{key}';");
                    foreach (var member in members)
                        family.WriteLine($"import {{ {member} }} from '../{member}';");
                    family.WriteLine($"export type {{ {string.Join(", ", members)} }};");
                    family.WriteLine($"const variants = {{ {string.Join(", ", members)} }};");
                    family.WriteLine($"export type {key} = XMLSubtype<'{key}', typeof Base, typeof variants>;");
                    family.WriteLine($"export type {key}Encoded = XMLSubtypeOutput<'{key}', typeof Base, typeof variants>;");
                    family.WriteLine($"export const {key}: t.Type<{key}, {key}Encoded, unknown> = xmlSubtypeUnion('{key}', Base, variants);");
                }
            }


            foreach (var node in classesCollector.StaticClasses)
            {
                if (node == addressMapping && parser != null) continue;
                GenConstEnum(outDir, node, true);
            }

            GenReceivingCardModels(Path.Combine(rootDir, "dll", "ScanBordInfo.xml"), outDir);
            index.Add("ReceivingCardModels");
            index.Add("api");
            using StreamWriter indexFile = new(Path.Join(outDir, "index.ts"));
            WriteGeneratorSource(indexFile, outDir);
            // index.Sort();
            foreach (var export in index)
            {
                if (export == "OldChipType") continue;
                indexFile.WriteLine(
                    $"export {(export == "Session" ? $"{{ default as {export}}}" : "*")} from './{export}';");
            }

            WriteLine($"C# output: {Directory.GetFiles(outDir, "*.ts", SearchOption.AllDirectories).Length} TypeScript files");

            // foreach (var (baseType, derived) in GetUnions(classesCollector))
            // {
            //     WriteLine($"{baseType}: {string.Join(", ", derived)}");
            // }

            return 0;
        }

        public static bool IsPublic(SyntaxTokenList modifiers) => modifiers.Any(mod => mod.ValueText == "public");
        public static bool IsPrivate(SyntaxTokenList modifiers) => modifiers.Any(mod => mod.ValueText == "private");

        public static bool IsStatic(SyntaxTokenList modifiers) => modifiers.Any(mod => mod.ValueText == "static");
        private static bool IsConst(SyntaxTokenList modifiers) => modifiers.Any(mod => mod.ValueText == "const");

        public static bool IsSerializable(BaseTypeDeclarationSyntax node)
        {
            return node.AttributeLists.Any(list =>
                list.Attributes.Any(attr => attr.Name.ToString() == "Serializable"));
        }

        public static bool IsIgnored(MemberDeclarationSyntax node) =>
            node.AttributeLists.Any(list =>
                list.Attributes.Select(attr => attr.Name).OfType<IdentifierNameSyntax>()
                    .Any(ident => ident.Identifier.ValueText == "XmlIgnore"));


        public static bool HasBaseType(BaseTypeDeclarationSyntax node, string baseType) =>
            GetBaseTypes(node).Any(typeName => typeName == baseType);

        private static ICollection<string> GetBaseTypes(BaseTypeDeclarationSyntax node)
        {
            var types = node.BaseList?.Types;
            return types != null
                ? types.OfType<SimpleBaseTypeSyntax>().Select(bt => bt.Type).OfType<IdentifierNameSyntax>()
                    .Select(t => t.Identifier.ValueText).ToArray()
                : new string[] { };
        }

        // private static IEnumerable<(string, IEnumerable<string>)> GetUnions(
        //     ClassesCollector classesCollector)
        // {
        //     return from node in classesCollector.SerializableClasses
        //         let attrs = (
        //             from list in node.AttributeLists
        //             from attr in list.Attributes
        //             where attr.Name.Kind() == SyntaxKind.IdentifierName
        //             let name = (IdentifierNameSyntax)attr.Name
        //             where name.Identifier.ValueText is "XmlInclude" or "ChipXmlInclude"
        //             select attr)
        //         where attrs.Any()
        //         let baseType = node.Identifier.ValueText
        //         let exps = from attr in attrs
        //             where attr.ArgumentList != null
        //             select attr.ArgumentList?.Arguments.First().Expression
        //         let includes = from exp in exps
        //             where exp.Kind() == SyntaxKind.TypeOfExpression
        //             let typeOf = (TypeOfExpressionSyntax)exp
        //             select ((IdentifierNameSyntax)typeOf.Type).Identifier.ValueText
        //         // let exts = from exp in exps
        //         //     where exp.Kind() == SyntaxKind.SimpleMemberAccessExpression
        //         //     let acc = (MemberAccessExpressionSyntax)exp
        //         //     let dervived = from classNode in classesCollector.Classes
        //         //         where
        //         select (baseType, includes);
        // }
    }
}
