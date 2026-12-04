// cspell:ignore Borad
import { isDeepStrictEqual } from 'node:util';

import AddressMapping from '@novastar/native/AddressMapping';
import { ChipTypeEnum } from '@novastar/native/ChipType';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';

import { editScannerBinData } from './ScannerBinData';

// ScanBoardProperty.ToArray in Nova.LCT.GigabitSystem.DataClass.dll.
const brightnessRegisters = {
  Brightness: AddressMapping.GlobalBrightnessAddr,
  RedBright: AddressMapping.RedBrightnessAddr,
  GreenBright: AddressMapping.GreenBrightnessAddr,
  BlueBright: AddressMapping.BlueBrightnessAddr,
  VRedBright: AddressMapping.VRedBrightnessAddr,
  RealBrightnessOf2053: AddressMapping.GlobalBrightnessOf2053Addr,
} satisfies Partial<Record<keyof ScanBoardProperty, number>>;

export function isBrightnessField(field: string): field is keyof typeof brightnessRegisters {
  return Object.hasOwn(brightnessRegisters, field);
}

/**
 * Compile verified ICN2053 XML edits against the RCCB that supplied the other settings. Keep all
 * record boundaries, optional tables, reserved bytes and delays. Reject an inconsistent baseline
 * or any edit whose effect on the generated register data has not been established.
 * @see Nova.LCT.GigabitSystem.DataClass.dll — ScanBoardProperty.ToArray
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScannerPropertyDataProcess.GetDataSendData
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScannerPropertyWriterNew.SendParametersToAllScanBd
 */
export function compileRcfgxEdits(
  original: ScanBoardProperty,
  edited: ScanBoardProperty,
  binary: Buffer,
): Buffer {
  if (original.StandardLedModuleProp?.DriverChipType !== ChipTypeEnum.Chip_ICN2053)
    throw new TypeError('RCFGX compilation requires an ICN2053 baseline');

  const updates = new Map<number, { field: string; before: number; after: number }>();
  const fields = new Set([...Object.keys(original), ...Object.keys(edited)]);
  for (const field of fields) {
    const key = field as keyof ScanBoardProperty;
    if (
      isDeepStrictEqual(original[key], edited[key]) &&
      Object.hasOwn(original, key) === Object.hasOwn(edited, key)
    )
      continue;
    if (!isBrightnessField(field))
      throw new TypeError(
        `Receiving-card properties changed: unsupported RCFGX edit ${field}; use discardBinary for XML-only export`,
      );
    const before = original[field];
    const after = edited[field];
    if (
      before === undefined ||
      after === undefined ||
      !Number.isInteger(after) ||
      after < 0 ||
      after > 255
    )
      throw new RangeError(`RCFGX ${field} requires an integer from 0 to 255`);
    updates.set(brightnessRegisters[field], { field, before, after });
  }

  let driverFound = false;
  const found = new Set<number>();
  const result = editScannerBinData(binary, (address, data) => {
    // ScanBoradParamAccessor.SendConfigArray omits capability and file kill-mode records.
    if (
      address === AddressMapping.ScanCardFunctionAddr ||
      address === AddressMapping.RcfgxKillModeAddr
    )
      return;
    const driverOffset = AddressMapping.DriverTypeAddr - address;
    if (driverOffset >= 0 && driverOffset < data.length) {
      if (data[driverOffset] !== ChipTypeEnum.Chip_ICN2053)
        throw new TypeError('RCFGX driver differs between the baseline XML and RCCB');
      driverFound = true;
    }
    for (const [register, { field, before, after }] of updates) {
      const offset = register - address;
      if (offset < 0 || offset >= data.length) continue;
      if (data[offset] !== before)
        throw new TypeError(`RCFGX baseline XML and RCCB disagree on ${field}`);
      data[offset] = after;
      found.add(register);
    }
  });
  if (!driverFound) throw new TypeError('RCFGX baseline RCCB has no driver type');
  for (const [register, { field }] of updates) {
    if (!found.has(register))
      throw new TypeError(`RCFGX baseline RCCB has no register for ${field}`);
  }
  return result;
}
