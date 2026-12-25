using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.RegularExpressions;
using System.Xml.Linq;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace gen
{
    internal sealed record CatalogChip(int Code, string Name, bool CabinetTool);
    internal sealed record ChipCatalog(string Path, IReadOnlyList<CatalogChip> Chips);

    internal static partial class Program
    {
        private static int ParseChipCode(string value)
        {
            if (value == null) return -1;
            return int.TryParse(value.StartsWith("0x", StringComparison.OrdinalIgnoreCase) ? value[2..] : value,
                NumberStyles.HexNumber, CultureInfo.InvariantCulture, out var code) ? code : -1;
        }

        // ProtocolEnum.ChipConfigHelper filters hidden/invalid entries at each level.
        // DataClass.ChipDataReverberator additionally registers hidden chips supplied by plug-ins.
        private static ChipCatalog ReadChipCatalog(string path, IEnumerable<TypeDeclarationSyntax> classes,
            IEnumerable<string> legacyNames)
        {
            var plugInCodes = new HashSet<int>();
            foreach (var type in classes.Where(c => HasBaseType(c, "ChipInfoBase")))
            {
                foreach (var member in type.Members.Where(m =>
                    m is PropertyDeclarationSyntax p && p.Identifier.ValueText == "ChipType" ||
                    m is FieldDeclarationSyntax f && f.Declaration.Type.ToString() == "ChipType"))
                {
                    var match = Regex.Match(member.ToString(), @"(?:new ChipType|ChipType\.op_Implicit)\((\d+)\b");
                    if (match.Success) plugInCodes.Add(int.Parse(match.Groups[1].Value));
                }
            }

            var chips = XDocument.Load(path).Root.Element("drive").Descendants("chip")
                .Where(e => (string)e.Attribute("invalid") is null or "0")
                .Select(e => new {
                    Code = ParseChipCode((string)e.Attribute("id")),
                    Name = (string)e.Attribute("name"),
                    Text = (string)e.Attribute("text"),
                    Visible = !e.AncestorsAndSelf().Any(node => (string)node.Attribute("hide") == "1"),
                    CabinetTool = (string)e.Attribute("isCabinetToolchip") == "1",
                    MainCode = ParseChipCode((string)e.Attribute("mainid"))
                })
                .Where(c => c.Code > 255 && (c.Visible || plugInCodes.Contains(c.Code)))
                .OrderByDescending(c => c.Visible)
                .DistinctBy(c => c.Code).OrderBy(c => c.Code);
            var names = legacyNames.ToHashSet(StringComparer.Ordinal);
            var result = new List<CatalogChip>();
            foreach (var chip in chips)
            {
                // Three catalog names reuse a legacy identifier for another ID. The display text
                // is the vendor's distinct name, e.g. RT5967 for 0x104.
                var name = chip.Name;
                if (!names.Add(name))
                {
                    name = chip.Text;
                    if (string.IsNullOrEmpty(name) || !names.Add(name))
                        throw new InvalidOperationException($"Ambiguous chip name {name} for code {chip.Code}");
                }
                if (chip.CabinetTool && chip.Visible && chip.MainCode != chip.Code)
                    throw new InvalidOperationException($"Cabinet tool ID {chip.Code} differs from main ID {chip.MainCode}");
                result.Add(new CatalogChip(chip.Code, name, chip.Visible && chip.CabinetTool));
            }
            return new ChipCatalog(path, result);
        }
    }
}
