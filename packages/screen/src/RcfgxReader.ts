// cspell:ignore Autobyte Borad Canbinet Muti READSCANNERINFO Readback Recaculate SAVEPARAMS
import { ResponseError, TimeoutError } from '@novastar/codec';
import Address from '@novastar/native/AddressMapping';
import Scanner from '@novastar/native/AddressMappingScanner';
import { IrRegularCabinetProperty } from '@novastar/native/IrRegularCabinetProperty';
import { CommonIrCabinetTypeEnum } from '@novastar/native/CommonIrCabinetType';
import { ChipTypeEnum } from '@novastar/native/ChipType';
import CommandTimeOut from '@novastar/native/CommandTimeOut';
import createReadCorrectionDataToScan from '@novastar/native/api/ReadCorrectionDataToScan';
import createReadOnePackageSBParameters from '@novastar/native/api/ReadOnePackageSBParameters';
import createSetParameterStore2SpiFlash from '@novastar/native/api/SetParameterStore2SpiFlash';

import { ConfigXml } from './ConfigXml';
import { unpack } from './common';
import { formatPainterRanges, type RegisterRange } from './FormatPainterRegisters';
import { configFromReadback, type ReceivingCardConfig } from './ReceivingCardConfig';
import {
  readbackChipType,
  readbackProperty,
  type ReceivingCardReadbackProperty,
} from './ReceivingCardPropertyReadback';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import { encodeScannerBinData } from './ScannerBinData';
import type { SessionAPI } from './Session';

const optionalBlocks: ReadonlySet<number> = new Set([
  Address.NewOETableAddr,
  Address.LowGrayCodeTableAddr,
  Address.IrRegular_DataGroupOutputInfoAddrNew,
]);

// ChipLSBase.dll and ChipLS9903.dll implement ILSChipParamRegistor. These drivers replace
// their smaller Format Painter RAM pages with four extended reads before creating the BIN.
const lsParameterChips: ReadonlySet<ChipTypeEnum> = new Set([
  ChipTypeEnum.Chip_LS9917,
  ChipTypeEnum.Chip_LS9919,
  ChipTypeEnum.Chip_LS9920,
  ChipTypeEnum.Chip_LS9926,
  ChipTypeEnum.Chip_LS9928,
  ChipTypeEnum.Chip_LS9929,
  ChipTypeEnum.Chip_LS9930,
  ChipTypeEnum.Chip_LS9931,
  ChipTypeEnum.Chip_LS9935,
  ChipTypeEnum.Chip_LS9935B,
  ChipTypeEnum.Chip_LS9936,
  ChipTypeEnum.Chip_LS9961,
  ChipTypeEnum.Chip_LS9903,
  ChipTypeEnum.Chip_LS9025,
  ChipTypeEnum.Chip_LS9001B,
  ChipTypeEnum.Chip_LS9932,
  ChipTypeEnum.Chip_LS9001H,
  ChipTypeEnum.Chip_LS9956,
  ChipTypeEnum.Chip_LS9952,
  ChipTypeEnum.Chip_LS9005,
  ChipTypeEnum.Chip_LS9001,
  ChipTypeEnum.Chip_LS9004,
  ChipTypeEnum.Chip_LS9937,
  ChipTypeEnum.Chip_LS9937D,
  ChipTypeEnum.Chip_LS6853,
  ChipTypeEnum.Chip_LS6850,
]);

/** Register bytes received from the addressed card, including its unmodified capability and parameter tables. */
export interface ReceivingCardRegisters {
  readonly registers: ReadonlyMap<number, Buffer>;
  /** Blocks whose read timed out or received a negative ACK and for which NovaLCT requires XML regeneration. */
  readonly missingRegisters: readonly number[];
  /** Addresses that echoed unrelated reads. Raw replies stay in registers for diagnostics only. */
  readonly echoedRegisters?: readonly number[];
}

/** The recognized subset of the XML model and its original live register data remain available to the caller. */
export interface ReceivingCardReadback extends ReceivingCardConfig, ReceivingCardRegisters {
  readonly observed: ReceivingCardReadbackProperty;
}

/** Read one complete register block. Verify each transport chunk even for tables larger than 65535 bytes. */
export async function readRegister(
  session: SessionAPI,
  target: ReceivingCardTarget,
  address: number,
  length: number,
): Promise<Buffer> {
  const { sender, port, receivingCard } = target;
  const maxLength = session.connection.maxLength || 256;
  if (!Number.isInteger(maxLength) || maxLength < 1)
    throw new RangeError('Invalid connection packet size');
  const bytes = Buffer.alloc(length);
  for (let offset = 0; offset < length;) {
    const size = Math.min(maxLength, 0xffff, length - offset);
    const request =
      address === Scanner.Scanner_ParamAddr && size === Scanner.Scanner_ParamAddr_length
        ? createReadOnePackageSBParameters(sender, port, receivingCard)
        : createReadCorrectionDataToScan(sender, port, receivingCard, size, address + offset);
    request.timeout = CommandTimeOut.SENDER_READSCANNERINFO_TIMEOUT;
    // eslint-disable-next-line no-await-in-loop
    const reply = await session.connection.send(request);
    if (reply.data.length !== size)
      throw new Error(
        `Short receiving-card reply at 0x${request.address.toString(16)}: expected ${size}, received ${reply.data.length}`,
      );
    reply.data.copy(bytes, offset);
    offset += size;
  }
  return bytes;
}

// MCTRL300 / ICN2053, measured on USB with 256-byte transfers. The first page of either
// optional table can repeat a previous topology or point-table reply with a successful ACK.
// NovaLCT 5.9.4, ScanBoardFormatPainter.dll, FormatPainter.ReadFormatPainterData checks
// for missing replies. Checking two distinct preceding reads is an additional safeguard.
const probeSize = 256;

async function findEchoedTables(
  session: SessionAPI,
  target: ReceivingCardTarget,
  registers: ReadonlyMap<number, Buffer>,
): Promise<number[]> {
  const pages: { address: number; data: Buffer }[] = [];
  for (const base of [Address.LightPlankFlashTopologyAddr1, Address.ScanBoardRunLineTableAddr]) {
    const table = registers.get(base);
    if (!table) continue;
    for (
      let offset = 0;
      offset + probeSize <= table.length && pages.length < 2;
      offset += probeSize
    ) {
      const data = table.subarray(offset, offset + probeSize);
      if (!pages[0]?.data.equals(data)) pages.push({ address: base + offset, data });
    }
  }
  if (pages.length !== 2) return [];

  const echoed: number[] = [];
  for (const address of [Address.LowGrayCodeTableAddr, Address.NewOETableAddr]) {
    if (!registers.has(address)) continue;
    let matches = 0;
    // Keep each pair adjacent. Use native ReadCorrectionDataToScan via readRegister for
    // these partial reads, targeting the same physical receiver throughout.
    for (const page of pages) {
      // eslint-disable-next-line no-await-in-loop
      const source = await readRegister(session, target, page.address, probeSize);
      if (!source.equals(page.data)) throw new Error('Receiving-card data changed during readback');
      // eslint-disable-next-line no-await-in-loop
      const reply = await readRegister(session, target, address, probeSize);
      if (!reply.equals(source)) break;
      matches++;
    }
    if (matches === pages.length) echoed.push(address);
  }
  return echoed;
}

/** Internal RCFGX capability probe shared by Format Painter capture and targeted verification. */
export async function readRcfgxCapabilities(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<Buffer> {
  const capabilities = await readRegister(session, target, Address.ScanCardFunctionAddr, 512);
  const ncpOffset = Scanner.Scanner_NCPTypeAddr - Address.ScanCardFunctionAddr;
  if ((capabilities[ncpOffset] & 16) !== 0)
    throw new TypeError('This receiving card only supports NCP configurations');
  return capabilities;
}

/**
 * Capture the selected card's live Format Painter registers. Every request is addressed and read-only.
 * The irregular point table comes from the running card. Optional block failures are reported in
 * missingRegisters. Other failed or truncated reads reject. No screen discovery is required.
 * ICN2053 captures with 256-byte packets also check whether optional tables echo unrelated reads.
 * @see NovaLCT 5.9.4, ScanBoardFormatPainter.dll — FormatPainter.ReadFormatPainterData / GetScanBoardPropertyByData
 */
export async function readReceivingCardRegisters(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<ReceivingCardRegisters> {
  const selected = { ...target };
  assertReceivingCardTarget(selected);
  const registers = new Map<number, Buffer>();
  const missingRegisters: number[] = [];
  const read = async (address: number, length: number) => {
    const bytes = await readRegister(session, selected, address, length);
    registers.set(address, bytes);
    return bytes;
  };
  const capabilities = await readRcfgxCapabilities(session, selected);
  registers.set(Address.ScanCardFunctionAddr, capabilities);
  if ((capabilities[49] & 16) !== 0) await read(Address.AutobyteFrequency21Addr, 1024);
  await read(Scanner.Scanner_CorrectionThresholdBaseAddr, 512);
  const main = await read(Scanner.Scanner_ParamAddr, Scanner.Scanner_ParamAddr_length);
  let pointLength = 0;
  for (const [address, length] of formatPainterRanges(capabilities, main)) {
    if (address === Address.ScanBoardRunLineTableAddr) {
      // Keep record order while deferring hardware I/O as in GetScanBoardPropertyByData.
      pointLength = length;
      if (pointLength > Address.RedGammaTableAddr - address)
        throw new RangeError('Cabinet point table exceeds the register address space');
      if (length) registers.set(address, Buffer.alloc(0));
    } else {
      try {
        // eslint-disable-next-line no-await-in-loop
        await read(address, length);
      } catch (error) {
        if (
          !optionalBlocks.has(address) ||
          !(error instanceof ResponseError || error instanceof TimeoutError)
        )
          throw error;
        missingRegisters.push(address);
      }
    }
  }
  const chip = readbackChipType(main);
  if (chip !== undefined && lsParameterChips.has(chip)) {
    const extended: RegisterRange[] = [
      [Address.Scanner_MutiChipRamCAddr, 4096],
      [Address.LowGrayCodeTableAddr, 2048],
      [Address.NewOETableAddr, 2048],
      [Address.Scanner_MutiChipRamBAddr, 4096],
    ];
    for (const [address, length] of extended) {
      // eslint-disable-next-line no-await-in-loop
      await read(address, length);
    }
    for (let page = 1; page <= 3; page += 1)
      registers.delete(Address.Scanner_MutiChipRamBAddr + page * 256);
  }
  if (pointLength) await read(Address.ScanBoardRunLineTableAddr, pointLength);
  if (chip === ChipTypeEnum.Chip_ICN2053 && (session.connection.maxLength || 256) === probeSize) {
    const echoedRegisters = await findEchoedTables(session, selected, registers);
    if (echoedRegisters.length) return { registers, missingRegisters, echoedRegisters };
  }
  return { registers, missingRegisters };
}

function readbackBinary({ registers, echoedRegisters }: ReceivingCardRegisters): Buffer {
  const record = (address: number, value: number, delay = 0) => ({
    address,
    data: Buffer.from([value]),
    delay,
  });
  const result = [record(Address.RcfgxKillModeAddr, Address.RcfgxKillModeValue, 100)];
  // AdditionalRegisterAddr inserts the frequency command immediately BEFORE the TBS gamma slot,
  // even when that slot was skipped, and excludes the read-only capability table from the BIN.
  const beforeGamma = registers.has(Scanner.ExtendLoadParameterAddr)
    ? Scanner.ExtendLoadParameterAddr
    : Address.Module_RemoveChipChannelAddr;
  const frequencyMode = record(Address.RecaculateFreParameterAddr, 3);
  for (const [address, bytes] of registers) {
    if (address === Address.ScanCardFunctionAddr || echoedRegisters?.includes(address)) continue;
    const data = Buffer.from(bytes);
    if (address === Scanner.Scanner_ParamAddr) data[469] = 0;
    result.push({ address, data, delay: 0 });
    if (address === beforeGamma) result.push(frequencyMode);
  }
  result.push(
    record(
      Address.Scanner_CloseThermalCompensationSwitchAddr,
      Address.Scanner_CloseThermalCompensationSwitchValue,
    ),
    record(Address.RecaculateFreParameterAddr, 0, 3000),
    record(Address.RecaculateParameterAddr, 0, 2000),
  );
  return encodeScannerBinData(result);
}

/**
 * CustomTransform.LoadIrCabinetPropFromData accepts a padded LZMA-alone XML stream. NovaLCT
 * falls back to the active point table when no cabinet XML can be decoded.
 */
async function readCabinetProperty(block: Buffer): Promise<IrRegularCabinetProperty | undefined> {
  const size = block.readBigUInt64LE(5);
  const expandedLimit = 16 * 1024 * 1024;
  if (
    block[0] >= 225 ||
    size < 1n ||
    size > BigInt(expandedLimit) ||
    block.readUInt32LE(1) > expandedLimit
  )
    return undefined;
  try {
    const bytes = Buffer.from(await unpack(block.subarray(0, 5), Number(size), block.subarray(13)));
    if (bytes.length === Number(size)) return new ConfigXml(IrRegularCabinetProperty, bytes).value;
  } catch {
    // Invalid or absent cabinet XML is common on cards configured by older NovaLCT versions.
  }
  return undefined;
}

/**
 * Read one physical card into a saveable RCFGX with a live RCCB. The XML contains only recognized
 * properties. Check observed to distinguish those fields from native XML defaults in property.
 * Missing optional BIN inputs or an unrepresentable chip reject export. Use readReceivingCardRegisters
 * to inspect those raw captures. Takes no flash action and does not change any card registers.
 * Confirmed echoes are reported in echoedRegisters and excluded from the sendable RCCB.
 * @see NovaLCT 5.9.4, ScanBoardFormatPainter.dll — ScannerReaderOperate.ReadScanBorad / GetBin / GetScannerBinData
 */
export async function readReceivingCardConfig(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<ReceivingCardReadback> {
  const capture = await readReceivingCardRegisters(session, target);
  if (capture.missingRegisters.length)
    throw new Error(
      `RCFGX requires XML regeneration after missing register(s): ${capture.missingRegisters.map((address) => '0x' + address.toString(16)).join(', ')}`,
    );
  const observed = readbackProperty(capture.registers);
  if (observed.StandardLedModuleProp.DriverChipType === undefined)
    throw new TypeError('Receiving-card driver is not representable in RCFGX XML by this library');
  const cabinet = await readCabinetProperty(
    capture.registers.get(Address.ScannerIrCanbinetCfgAddr)!,
  );
  const modules = cabinet?.ModuleListInCabinet ?? [];
  const firstModule = modules[0]?.ModuleProperty;
  if (firstModule) {
    observed.ScanSequenceAdjustEn = true;
    if (firstModule.NewScanABCDCode)
      observed.StandardLedModuleProp.NewScanABCDCode = Buffer.from(firstModule.NewScanABCDCode);
  }
  if (
    cabinet &&
    observed.IsIrRegular &&
    observed.CommonIrCabinetMode === CommonIrCabinetTypeEnum.None
  ) {
    for (const { ModuleProperty: module } of modules) {
      if (!module) continue;
      module.DriverChipType = observed.StandardLedModuleProp.DriverChipType;
      if (firstModule?.PointTableData && module.PointTableData?.every((byte) => byte === 0)) {
        module.PointTableData = Buffer.from(firstModule.PointTableData);
      }
    }
    observed.IrCabinetProp = cabinet;
  }
  return Object.assign(configFromReadback(observed, readbackBinary(capture)), capture, {
    observed,
  });
}

/**
 * Request SPI flash storage of the currently active parameters on exactly one receiving card.
 * Returns after its command acknowledgement. Power-cycle persistence requires a device check.
 * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — Form_LEDScreenConfig, SetParameterStore2SpiFlash
 */
export async function persistReceivingCardConfig(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<void> {
  assertReceivingCardTarget(target);
  const request = createSetParameterStore2SpiFlash(
    target.sender,
    target.port,
    target.receivingCard,
    false,
    0,
  );
  request.timeout = CommandTimeOut.SENDER_SAVEPARAMS_TIMEOUT + 10_000;
  await session.connection.send(request);
}
