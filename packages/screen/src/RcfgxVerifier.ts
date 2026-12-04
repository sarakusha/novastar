// cspell:ignore Borad Pority Fucntion Readback Lenth
import Address from '@novastar/native/AddressMapping';
import Scanner from '@novastar/native/AddressMappingScanner';
import { ChipTypeEnum } from '@novastar/native/ChipType';

import { formatPainterRanges } from './FormatPainterRegisters';
import { readRcfgxCapabilities, readRegister } from './RcfgxReader';
import type { ReceivingCardConfig } from './ReceivingCardConfig';
import { readbackChipType } from './ReceivingCardPropertyReadback';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SendParam } from './ScanBdRecordNoSendParams';
import type { SessionAPI } from './Session';

/** A continuous span actually written by the RCCB and read from the addressed card. */
export interface ReceivingCardComparison {
  readonly field: string;
  /** First compared register address. Length and offset within the named field are in bytes. */
  readonly address: number;
  readonly length: number;
  readonly offset: number;
  readonly status: 'match' | 'mismatch';
  readonly differentBytes: number;
  readonly firstDifferenceAddress?: number;
  /** Complete unsigned field values for integers. For byte spans, the first unequal byte, if any. */
  readonly kind: 'integer' | 'bytes';
  readonly expected?: number;
  readonly actual?: number;
}

/** Part of the RCCB that a live register comparison could not verify. */
export interface ReceivingCardSkippedRange {
  readonly address: number;
  readonly length: number;
  /** Zero-based index of the source record. A failed read can cover several merged records. */
  readonly record?: number;
  readonly field?: string;
  readonly reason:
    | 'not-applied'
    | 'command'
    | 'transfer-timing'
    | 'vendor-normalized'
    | 'no-stable-readback'
    | 'read-failed';
  readonly detail?: string;
}

/** Results for one physical card's active parameters at the time of the reads. */
export interface ReceivingCardVerification {
  readonly target: Readonly<ReceivingCardTarget>;
  /** A mismatch takes priority over skipped ranges. Match requires complete RCCB coverage. */
  readonly status: 'match' | 'mismatch' | 'incomplete';
  /** Decoded native driver identity from the live register table, when recognized. */
  readonly observedDriverChipType?: ChipTypeEnum;
  readonly comparisons: readonly ReceivingCardComparison[];
  readonly skipped: readonly ReceivingCardSkippedRange[];
}

interface Field {
  name: string;
  address: number;
  length: number;
  table?: boolean;
  normalized?: boolean;
  expected?: Buffer;
  present?: Buffer;
}

function verificationFields(capabilities: Buffer, main: Buffer): Field[] {
  const integer = (name: string, address: number, length = 1): Field => ({ name, address, length });
  const table = (name: string, address: number, length: number): Field => ({
    name,
    address,
    length,
    table: true,
  });
  const fields = [
    integer('Brightness', Scanner.Scanner_Brightness),
    integer('RedBright', Address.RedBrightnessAddr),
    integer('GreenBright', Address.GreenBrightnessAddr),
    integer('BlueBright', Address.BlueBrightnessAddr),
    integer('VRedBright', Address.VRedBrightnessAddr),
    integer('ModulePixelCols', Address.ModuleWidthAddr),
    integer('ModulePixelRows', Address.ModuleHeightAddr),
    integer('DriverType', Address.DriverTypeAddr),
    integer('ScanType', Address.ScanModeAddr),
    integer('OEPolarity', Address.OEPorityAddr),
    integer('DecoderType', Address.DecodeTypeAddr),
    integer('DataGroup', Address.GroupNumInModuleAddr),
    table('DataGroupSequence', Address.DataGroupSequenceAddr, Address.DataGroupSequenceOccupancy),
    integer('ModuleCols', Address.ModuleColsAddr),
    integer('ModuleRows', Address.ModuleRowsAddr),
    integer('Width', Address.ControlWidthAddr, Address.ControlWidthOccupancy),
    integer('Height', Address.ControlHeightAddr, Address.ControlHeightOccupancy),
    integer('PhysicalDataGroupNum', Address.PhysicalTotalDataGroupNumAddr),
    integer('ModCascadeType', Address.CascadeDiretionAddr),
    integer('TotalPointInTable', Address.TotalPointInTableAddr, Address.TotalPointInTableOccupancy),
    integer(
      'PointNumberPerDriver',
      Address.PointNumPerDriveAddr,
      Address.PointNumPerDriveOccupancy,
    ),
    integer('LogicalDataGroupNum', Address.LogicalTotalDataGroupNumAddr),
    integer('DriverFucntion', Address.DriverFucntionAddr),
    // DataClass.dll, ScanBoardProperty.FromArray: low nibble selects the driver, high nibble the decoder.
    integer('DriverAndDecoderSubtypes', Scanner.Scanner_ParamAddr + 103),
    // FormatPainter.ReadFormatPainterData replaces this live byte with zero before exporting.
    { name: 'ScannerLowDelay', address: Address.ScannerLowDelayAddr, length: 1, normalized: true },
    table('RGBCode', Address.RgbCodeAddr, Address.RgbCodeOccupancy),
    table('RedGammaTable', Address.RedGammaTableAddr, Address.RedGammaTableOccupancy),
    table('GreenGammaTable', Address.GreenGammaTableAddr, Address.GreenGammaTableOccupancy),
    table('BlueGammaTable', Address.BlueGammaTableAddr, Address.BlueGammaTableOccupancy),
  ];
  if (readbackChipType(main) === ChipTypeEnum.Chip_ICN2053) {
    fields.push(integer('RealBrightnessOf2053', Address.GlobalBrightnessOf2053Addr));
  }
  if (main[Address.DriverTypeAddr - Scanner.Scanner_ParamAddr] === 255) {
    fields.push(
      integer('ExtendedDriverType', Address.DriverTypeAddr2Byte, Address.DriverTypeOccupancy2Byte),
    );
  }
  for (const [address, length] of formatPainterRanges(capabilities, main)) {
    if (address === Address.ModuleRunLineTableAddr) {
      fields.push(
        table('ModulePointTable', address, Math.min(length, Address.ModuleRunLineTableOccupancy)),
      );
    } else if (address === Address.ModuleRunLineTableExtAddr) {
      fields.push(table('ModulePointTable', address, length));
    } else if (
      address === Address.ScanBoardRunLineTableAddr &&
      length <= Address.RedGammaTableAddr - address
    ) {
      fields.push(table('CabinetPointTable', address, length));
    }
  }
  return fields.sort((a, b) => a.address - b.address);
}

// Project file writes only onto explicitly readable fields. Repeated and partially overlapping
// records replace earlier bytes. Holes stay absent even when the expected byte on either side is zero.
function projectRecords(
  records: readonly SendParam[],
  fields: Field[],
): ReceivingCardSkippedRange[] {
  const skipped: ReceivingCardSkippedRange[] = [];
  for (const [
    record,
    { address, data, delay, pollingTime, pollingWaitTime },
  ] of records.entries()) {
    const length = data.length;
    if (
      !length ||
      address === Address.ScanCardFunctionAddr ||
      address === Address.RcfgxKillModeAddr
    ) {
      skipped.push({ record, address, length, reason: 'not-applied' });
      continue;
    }
    if (delay || pollingTime || pollingWaitTime) {
      skipped.push({ record, address, length, reason: 'transfer-timing' });
    }
    const end = address + length;
    let cursor = address;
    for (const field of fields) {
      const start = Math.max(address, field.address);
      const stop = Math.min(end, field.address + field.length);
      if (stop <= start) continue;
      if (cursor < start)
        skipped.push({
          record,
          address: cursor,
          length: start - cursor,
          reason: 'no-stable-readback',
        });
      if (field.normalized) {
        skipped.push({
          record,
          field: field.name,
          address: start,
          length: stop - start,
          reason: 'vendor-normalized',
        });
        cursor = stop;
        continue;
      }
      field.expected ??= Buffer.alloc(field.length);
      field.present ??= Buffer.alloc(field.length);
      data.copy(field.expected, start - field.address, start - address, stop - address);
      field.present.fill(1, start - field.address, stop - field.address);
      cursor = stop;
    }
    if (cursor < end) {
      const command =
        (cursor >= Address.Scanner_cmdBase && end <= Address.Scanner_parameterBase) ||
        cursor === Address.Scanner_CloseThermalCompensationSwitchAddr;
      skipped.push({
        record,
        address: cursor,
        length: end - cursor,
        reason: command ? 'command' : 'no-stable-readback',
      });
    }
  }
  return skipped;
}

function compare(
  field: Field,
  offset: number,
  expected: Buffer,
  actual: Buffer,
): ReceivingCardComparison {
  let first = -1;
  let differentBytes = 0;
  for (let i = 0; i < expected.length; i++) {
    if (expected[i] !== actual[i]) {
      if (first < 0) first = i;
      differentBytes++;
    }
  }
  const address = field.address + offset;
  const integer = !field.table && expected.length === field.length;
  return {
    field: field.name,
    address,
    offset,
    length: expected.length,
    status: differentBytes ? 'mismatch' : 'match',
    differentBytes,
    firstDifferenceAddress: first < 0 ? undefined : address + first,
    kind: integer ? 'integer' : 'bytes',
    expected: integer
      ? expected.readUIntLE(0, expected.length)
      : first >= 0
        ? expected[first]
        : undefined,
    actual: integer ? actual.readUIntLE(0, actual.length) : first >= 0 ? actual[first] : undefined,
  };
}

/**
 * Compare the effective RCCB writes with active parameters on one physical receiving card.
 * Validates the target and sendable configuration before I/O. Reads the capability and 512-byte
 * parameter tables, then only comparable spans of the active point tables and RGB gamma tables.
 * A failed capability/parameter read rejects. Other failed or short reads appear in skipped.
 * Transfer delays, commands, volatile bytes and unrecognized ranges cannot establish a full match.
 * XML-only files require compilation first. The operation performs no writes or flash requests.
 * @see ScanBoardFormatPainter.dll — FormatPainter.ReadFormatPainterData / CalculateLenth
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScanBoradParamAccessor.SendConfigArray
 */
export async function verifyReceivingCardConfig(
  session: SessionAPI,
  target: ReceivingCardTarget,
  config: ReceivingCardConfig,
): Promise<ReceivingCardVerification> {
  const selected = { ...target };
  assertReceivingCardTarget(selected);
  return verifyReceivingCardParameters(session, selected, config.getParameters());
}

/** Compare a validated target and a private copy of the RCCB records captured before queueing. */
export async function verifyReceivingCardParameters(
  session: SessionAPI,
  selected: ReceivingCardTarget,
  records: readonly SendParam[],
): Promise<ReceivingCardVerification> {
  const capabilities = await readRcfgxCapabilities(session, selected);
  const main = await readRegister(
    session,
    selected,
    Scanner.Scanner_ParamAddr,
    Scanner.Scanner_ParamAddr_length,
  );
  const fields = verificationFields(capabilities, main);
  const skipped = projectRecords(records, fields);
  const comparisons: ReceivingCardComparison[] = [];
  for (const field of fields) {
    const { present, expected } = field;
    if (!present || !expected) continue;
    let offset = present.indexOf(1);
    while (offset >= 0) {
      const nextHole = present.indexOf(0, offset);
      const end = nextHole < 0 ? present.length : nextHole;
      const address = field.address + offset;
      const length = end - offset;
      try {
        const mainOffset = address - Scanner.Scanner_ParamAddr;
        const actual =
          mainOffset >= 0 && mainOffset + length <= main.length
            ? main.subarray(mainOffset, mainOffset + length)
            : // eslint-disable-next-line no-await-in-loop
              await readRegister(session, selected, address, length);
        comparisons.push(compare(field, offset, expected.subarray(offset, end), actual));
      } catch (error) {
        skipped.push({
          field: field.name,
          address,
          length,
          reason: 'read-failed',
          detail: error instanceof Error ? error.message : String(error),
        });
      }
      offset = present.indexOf(1, end);
    }
  }
  const mismatch = comparisons.some((c) => c.status === 'mismatch');
  return {
    target: selected,
    status: mismatch ? 'mismatch' : skipped.length || !comparisons.length ? 'incomplete' : 'match',
    observedDriverChipType: readbackChipType(main),
    comparisons,
    skipped,
  };
}
