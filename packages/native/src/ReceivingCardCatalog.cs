using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Xml.Linq;

namespace gen
{
    internal static partial class Program
    {
        // NovaLCT 5.9.4 Bin/Config/ScanBordInfo.xml. Several names can share a ModuleID.
        private static void GenReceivingCardModels(string path, string outDir)
        {
            var root = XDocument.Load(path).Root;
            if (root?.Name != "ArrayOfScanBordInfo" || !root.Elements("ScanBordInfo").Any())
                throw new InvalidDataException($"Missing receiving card catalog in {path}");

            var names = new HashSet<string>(StringComparer.Ordinal);
            using StreamWriter file = new(Path.Join(outDir, "ReceivingCardModels.ts"));
            file.WriteLine("// Automatically generated from NovaLCT 5.9.4, ../dll/ScanBordInfo.xml");
            file.WriteLine("import { createReceivingCardCatalog } from '../lib/receivingCardCatalog';");
            file.WriteLine("export type { ReceivingCardModel } from '../lib/receivingCardCatalog';");
            file.WriteLine("const catalog = createReceivingCardCatalog([");
            foreach (var row in root.Elements("ScanBordInfo"))
            {
                var name = ((string)row.Element("ScanBordName"))?.Trim();
                if (string.IsNullOrEmpty(name) || !names.Add(name))
                    throw new InvalidDataException($"Missing or duplicate ScanBordName '{name}' in {path}");

                int Number(string field, int max)
                {
                    var value = (int?)row.Element(field);
                    if (value is null or < 0 || value > max)
                        throw new InvalidDataException($"Invalid {field} for {name} in {path}");
                    return value.Value;
                }

                string Flag(string field) => (bool?)row.Element(field) switch
                {
                    true => "true",
                    false => "false",
                    null => throw new InvalidDataException($"Missing {field} for {name} in {path}")
                };

                var fields = new List<string>
                {
                    $"modelId: 0x{Number("ModuleID", ushort.MaxValue):X4}",
                    $"name: {JsonSerializer.Serialize(name)}",
                    $"supportsGammaTable: {Flag("IsSupportGammaTable")}",
                    $"supportsFunctionTable: {Flag("IsSupportFunctionTable")}",
                    $"supportsFontLibrary: {Flag("IsSupportFontLib")}"
                };
                if (row.Element("HardWareID") != null)
                    fields.Add($"hardwareId: {Number("HardWareID", 15)}");
                if (row.Element("IsSupportSoftwareTable") != null)
                    fields.Add($"supportsSoftwareTable: {Flag("IsSupportSoftwareTable")}");
                file.WriteLine($"  {{ {string.Join(", ", fields)} }},");
            }
            file.WriteLine("]);");
            file.WriteLine("""
                /** All receiving-card variants from NovaLCT 5.9.4 Bin/Config/ScanBordInfo.xml, in file order. */
                export const receivingCardModels = catalog.receivingCardModels;
                /**
                 * Look up model names by 16-bit model ID and optional four-bit hardware ID.
                 * Returns all candidates if the variant is unknown, or an empty array for an unknown model ID.
                 */
                export const getReceivingCardModels = catalog.getReceivingCardModels;
                /**
                 * Return the matching catalog entries with capability flags, without querying hardware.
                 * Uses the same ID matching rules as getReceivingCardModels. Hardware ID zero is valid.
                 * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadScanCardModle
                 */
                export const getReceivingCardModelInfo = catalog.getReceivingCardModelInfo;
                """);
        }
    }
}
