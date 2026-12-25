/** One model listed in NovaLCT 5.9.4 Bin/Config/ScanBordInfo.xml. */
export interface ReceivingCardModel {
  /** Unsigned 16-bit ModuleID returned by TGProtocolParser.ReadScanCardModle. */
  readonly modelId: number;
  /** ScanBordName as listed by NovaLCT. */
  readonly name: string;
  /** Optional low nibble of a valid ScanHardWareID reply. Zero is a valid ID. */
  readonly hardwareId?: number;
  readonly supportsGammaTable: boolean;
  readonly supportsFunctionTable: boolean;
  readonly supportsFontLibrary: boolean;
  /** Absent when the XML does not declare IsSupportSoftwareTable. */
  readonly supportsSoftwareTable?: boolean;
}

/** @internal The generated module supplies the catalog once, without runtime XML parsing. */
export function createReceivingCardCatalog(rows: ReceivingCardModel[]) {
  const byId = new Map<number, ReceivingCardModel[]>();
  for (const row of rows) {
    Object.freeze(row);
    const models = byId.get(row.modelId);
    if (models) models.push(row);
    else byId.set(row.modelId, [row]);
  }
  for (const models of byId.values()) Object.freeze(models);

  /**
   * Return every matching catalog entry in XML order, or an empty array for an unknown model.
   * A known hardware ID selects exact matches. Missing or unmatched IDs keep all candidates.
   * Does not communicate with a device.
   * @see NovaLCT 5.9.4 Bin/Config/ScanBordInfo.xml
   */
  function getReceivingCardModelInfo(
    modelId: number,
    hardwareId?: number,
  ): readonly ReceivingCardModel[] {
    const models = byId.get(modelId);
    if (!models) return [];
    if (hardwareId === undefined) return models;
    const matches = models.filter((model) => model.hardwareId === hardwareId);
    return matches.length ? matches : models;
  }

  /** Return model names using the same matching rules as getReceivingCardModelInfo. */
  function getReceivingCardModels(modelId: number, hardwareId?: number): readonly string[] {
    return getReceivingCardModelInfo(modelId, hardwareId).map((model) => model.name);
  }

  return {
    receivingCardModels: Object.freeze(rows),
    getReceivingCardModelInfo,
    getReceivingCardModels,
  };
}
