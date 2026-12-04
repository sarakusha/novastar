// cspell:ignore Scaner Sanner SAVEPARAMS SIMPLYCOMMAND SIMPLYFILE
import { delay, ErrorType, Request, ResponseError, TimeoutError } from '@novastar/codec';
import Address from '@novastar/native/AddressMapping';
import createReadCheckModuleFlashResult from '@novastar/native/api/ReadCheckModuleFlashResult_1';
import createReadCorrectionDataToScan from '@novastar/native/api/ReadCorrectionDataToScan';
import createReadLightPlankFlashTopology from '@novastar/native/api/ReadLightPlankFlashTopology';
import createReadScannerFunctionInfo from '@novastar/native/api/ReadScannerFunctionInfo';
import createGetScanerFunctionTable from '@novastar/native/api/GetScanerFunctionTable';
import createSetCheckModuleFlashCmd from '@novastar/native/api/SetCheckModuleFlashCmd';
import CommandTimeOut from '@novastar/native/CommandTimeOut';

import type { ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

/** One module-flash topology slot and its normal brightness/chroma coefficient results. */
export interface ModuleFlashSlot {
  /** Zero-based slot coordinates. Geometry is in receiving-card pixels. */
  readonly row: number;
  readonly column: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly expectedFlash: boolean;
  readonly status: 'present' | 'absent' | 'fault';
  readonly rawStatus: number;
  readonly flashType: number;
  readonly checksum: number;
  readonly coefficientPresence: 'present' | 'absent' | 'unknown';
  readonly rawCoefficientPresence?: number;
  readonly integrity: 'valid' | 'invalid' | 'unknown';
  readonly rawIntegrity?: number;
}

/** The result of the check supported by the selected receiving card. */
export interface ModuleFlashInspection {
  /** 'ready' applies to the reported verification level. */
  readonly status:
    | 'ready'
    | 'no-topology'
    | 'no-module-flash'
    | 'module-fault'
    | 'no-coefficients'
    | 'invalid-coefficients'
    | 'unverified';
  readonly verification: 'coefficients' | 'hardware-only';
  readonly rows: number;
  readonly columns: number;
  /** Slots in firmware order, down each column before advancing to the next. */
  readonly modules: readonly ModuleFlashSlot[];
}

// CorrectionConfig.dll, DefaultFlashCheckProtocol.LightPlankVerifyCommandValue.
const verifyModuleHardware = 4;
const verifyModulePresence = 9;
const verifyModuleCoefficients = 10;
type FlashCheckCommand =
  typeof verifyModuleHardware | typeof verifyModulePresence | typeof verifyModuleCoefficients;
const verifyModuleShortTimeoutMs = 30_000;
const verifyModuleTimeoutMs = 180_000;
const verifyModuleSettleMs = 1_000;
// CorrectionConfig.dll, CorrectionGlobal.GetSannerFunctionList.
const correctionFlashCheckCapabilityOffset = 24;
const correctionFlashCheckCapabilityMask = 0x08;
// CorrectionConfig.dll, FlashCheckSyncService.ExecuteLightPlankVerifyPipeline and
// UC_LightPlankFlash.CheckScannerIsFree use distinct intervals for checks and transfers.
const flashCheckPollIntervalMs = 300;
const transferPollIntervalMs = 500;
// CorrectionConfig.dll, DefaultFlashCheckParser.ParseTopology and ParseCheckResults.
const topologyRecordSize = 16;
const topologySignature = 0x0502;
const hardwareRecordSize = 4;
const coefficientRecordSize = 16;
const flashPresent = 5;
const flashAbsent = 3;

// CorrectionConfig.dll, DefaultFlashCheckParser.MapCoefValidityByte.
function decodePresence(raw?: number): ModuleFlashSlot['coefficientPresence'] {
  switch (raw) {
    case 5:
      return 'present';
    case 1:
      return 'absent';
    default:
      return 'unknown';
  }
}

// CorrectionConfig.dll, UC_LightPlankFlash.Map06000CorrectnessByte.
function decodeIntegrity(raw?: number): ModuleFlashSlot['integrity'] {
  const supportMask = 0xf1;
  const supported = 0x51;
  const correct = 0x02;
  if (raw === undefined || (raw & supportMask) !== supported) return 'unknown';
  return (raw & correct) !== 0 ? 'valid' : 'invalid';
}

async function readComplete(
  session: SessionAPI,
  request: Request,
  deadline = Infinity,
): Promise<Buffer> {
  const maxLength = session.connection.maxLength || 256;
  if (!Number.isInteger(maxLength) || maxLength < 1)
    throw new RangeError('Invalid connection packet size');
  const bytes = Buffer.alloc(request.length);
  for (const chunk of Request.makeChunks(request, maxLength)) {
    if (performance.now() >= deadline) throw new TimeoutError(chunk, 'Calibration readiness');
    // eslint-disable-next-line no-await-in-loop
    const { data } = await session.connection.send(chunk);
    if (data.length !== chunk.length) {
      throw new Error(
        `Invalid calibration reply at 0x${chunk.address.toString(16)}: expected ${chunk.length} bytes, received ${data.length}`,
      );
    }
    data.copy(bytes, chunk.address - request.address);
  }
  return bytes;
}

/**
 * Wait up to `timeoutMs` milliseconds for a complete acknowledged 256-byte response
 * from the validated receiving-card target. Timeouts and CRC failures are retried.
 * @see Nova.LCT.GigabitSystem.PollingScannerRegisters.dll, PollingScannerRegisterAccessor.ReadRegisterState
 */
export async function waitForCalibrationReady(
  session: SessionAPI,
  { sender, port, receivingCard }: Readonly<ReceivingCardTarget>,
  timeoutMs: number,
  intervalMs = transferPollIntervalMs,
): Promise<void> {
  const deadline = performance.now() + timeoutMs;
  for (;;) {
    const request = createReadScannerFunctionInfo(sender, port, receivingCard);
    const remaining = Math.ceil(deadline - performance.now());
    if (remaining <= 0) throw new TimeoutError(request, 'Calibration readiness');
    request.timeout = Math.min(remaining, CommandTimeOut.SENDER_SAVEPARAMS_TIMEOUT);
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const deadlineReached = new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new TimeoutError(request, 'Calibration readiness')),
          remaining,
        );
      });
      // eslint-disable-next-line no-await-in-loop
      await Promise.race([readComplete(session, request, deadline), deadlineReached]);
      return;
    } catch (error) {
      if (
        !(error instanceof TimeoutError) &&
        !(
          error instanceof ResponseError &&
          [ErrorType.Timeout, ErrorType.RequestCRCError, ErrorType.ResponseCRCError].includes(
            error.res.ack,
          )
        )
      ) {
        throw error;
      }
    } finally {
      clearTimeout(timer);
    }
    const retryDelay = deadline - performance.now();
    if (retryDelay <= 0) throw new TimeoutError(request, 'Calibration readiness');
    // eslint-disable-next-line no-await-in-loop
    await delay(Math.min(intervalMs, retryDelay));
  }
}

function inspectionStatus(
  modules: readonly ModuleFlashSlot[],
  command: FlashCheckCommand,
): ModuleFlashInspection['status'] {
  if (modules.some(({ status }) => status === 'fault')) return 'module-fault';
  const expected = modules.filter(({ expectedFlash }) => expectedFlash);
  if (!expected.length) return 'no-module-flash';
  if (command === verifyModuleHardware) return 'ready';
  if (expected.some(({ coefficientPresence }) => coefficientPresence === 'absent')) {
    return 'no-coefficients';
  }
  if (expected.some(({ coefficientPresence }) => coefficientPresence !== 'present')) {
    return 'unverified';
  }
  if (command === verifyModulePresence) return 'ready';
  if (expected.some(({ integrity }) => integrity === 'invalid')) return 'invalid-coefficients';
  if (expected.some(({ integrity }) => integrity !== 'valid')) return 'unverified';
  return 'ready';
}

/**
 * Inspect module flash on one validated receiving card. Legacy cards report hardware
 * status. Cards advertising coefficient verification also check normal coefficient
 * presence, then run the saved coefficient integrity check once presence is confirmed.
 * The checks only read stored coefficients. Invalid reply lengths or topology reject.
 *
 * @see Nova.LCT.GigabitSystem.CorrectionConfig.dll,
 * FlashCheckSyncService.ExecuteLightPlankVerifyPipeline, DefaultFlashCheckParser.ParseTopology,
 * ParseCheckResults, ParseCoefValidity, ParseCoefValidity06000, and UC_LightPlankFlash.Map06000CorrectnessByte
 */
export async function inspectModuleFlash(
  session: SessionAPI,
  target: Readonly<ReceivingCardTarget>,
): Promise<ModuleFlashInspection> {
  const { sender, port, receivingCard } = target;
  await waitForCalibrationReady(session, target, verifyModuleTimeoutMs, flashCheckPollIntervalMs);
  const getCapabilities = createGetScanerFunctionTable(sender, port, receivingCard);
  getCapabilities.timeout = CommandTimeOut.SENDER_SIMPLYFILE_TIMEOUT;
  const capabilities = await readComplete(session, getCapabilities);
  if (
    (capabilities[correctionFlashCheckCapabilityOffset] & correctionFlashCheckCapabilityMask) ===
    0
  ) {
    return inspectFlashTier(session, target, verifyModuleHardware);
  }
  const presence = await inspectFlashTier(session, target, verifyModulePresence);
  if (presence.status !== 'ready') return presence;
  return inspectFlashTier(session, target, verifyModuleCoefficients);
}

async function inspectFlashTier(
  session: SessionAPI,
  target: Readonly<ReceivingCardTarget>,
  command: FlashCheckCommand,
): Promise<ModuleFlashInspection> {
  const { sender, port, receivingCard } = target;
  const verification = command === verifyModuleHardware ? 'hardware-only' : 'coefficients';
  const verify = createSetCheckModuleFlashCmd(sender, port, receivingCard, false, command);
  verify.timeout = CommandTimeOut.SENDER_SIMPLYCOMMAND_TIMEOUT;
  await session.connection.send(verify);
  await delay(verifyModuleSettleMs);
  await waitForCalibrationReady(
    session,
    target,
    command === verifyModuleCoefficients ? verifyModuleTimeoutMs : verifyModuleShortTimeoutMs,
    flashCheckPollIntervalMs,
  );

  const topologyRequest = createReadLightPlankFlashTopology(sender, port, receivingCard);
  topologyRequest.timeout = CommandTimeOut.SENDER_SIMPLYFILE_TIMEOUT;
  const topology = await readComplete(session, topologyRequest);
  const rows = topology[2];
  const columns = topology[3];
  if (topology.readUInt32LE(0) === 0)
    return { status: 'no-topology', verification, rows, columns, modules: [] };
  const slots = rows * columns;
  if (
    topology.readUInt16LE(0) !== topologySignature ||
    slots === 0 ||
    (slots + 1) * topologyRecordSize > topology.length
  ) {
    throw new Error('Invalid module flash topology header or slot count');
  }

  const hardwareRequest = createReadCheckModuleFlashResult(
    sender,
    port,
    receivingCard,
    slots * hardwareRecordSize,
  );
  hardwareRequest.timeout = CommandTimeOut.SENDER_SIMPLYFILE_TIMEOUT;
  const hardware = await readComplete(session, hardwareRequest);
  const readCoefficients = (address: number) => {
    const request = createReadCorrectionDataToScan(
      sender,
      port,
      receivingCard,
      slots * coefficientRecordSize,
      address,
    );
    request.timeout = CommandTimeOut.SENDER_SIMPLYFILE_TIMEOUT;
    return readComplete(session, request);
  };
  const presence =
    command === verifyModuleHardware
      ? undefined
      : await readCoefficients(Address.LightPlankFlashCoefValidityAddr);
  const integrity =
    command === verifyModuleCoefficients
      ? await readCoefficients(Address.LightPlankFlashCoefCorrectnessAddr)
      : undefined;
  const modules = Array.from({ length: slots }, (_, index): ModuleFlashSlot => {
    const topologyOffset = (index + 1) * topologyRecordSize;
    const hardwareOffset = index * hardwareRecordSize;
    const coefficientOffset = index * coefficientRecordSize;
    const expectedFlash = topology[topologyOffset] === flashPresent;
    const rawStatus = hardware[hardwareOffset];
    const width = topology.readUInt16LE(topologyOffset + 9);
    const height = topology.readUInt16LE(topologyOffset + 11);
    let status: ModuleFlashSlot['status'] = 'fault';
    if (expectedFlash && rawStatus === flashPresent && width > 0 && height > 0) status = 'present';
    if (!expectedFlash && rawStatus === flashAbsent) status = 'absent';
    const rawCoefficientPresence = presence?.[coefficientOffset];
    const rawIntegrity = integrity?.[coefficientOffset];
    return {
      row: index % rows,
      column: Math.floor(index / rows),
      x: topology.readUInt16LE(topologyOffset + 5),
      y: topology.readUInt16LE(topologyOffset + 7),
      width,
      height,
      expectedFlash,
      status,
      rawStatus,
      flashType: hardware[hardwareOffset + 1],
      checksum: hardware.readUInt16LE(hardwareOffset + 2),
      coefficientPresence: decodePresence(rawCoefficientPresence),
      rawCoefficientPresence,
      integrity: decodeIntegrity(rawIntegrity),
      rawIntegrity,
    };
  });
  return { status: inspectionStatus(modules, command), verification, rows, columns, modules };
}
