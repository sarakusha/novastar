// cspell:ignore SIMPLYCOMMAND
import type { Request } from '@novastar/codec';
import CommandTimeOut from '@novastar/native/CommandTimeOut';
import createSetCoefficientReloadFromIIcFlash from '@novastar/native/api/SetCoefficientReloadFromIIcFlash';
import createSetCoefficientStore2SpiFlash from '@novastar/native/api/SetCoefficientStore2SpiFlash';

import {
  inspectModuleFlash,
  type ModuleFlashInspection,
  waitForCalibrationReady,
} from './CalibrationModules';
import { type CalibrationSource, readCalibrationSource } from './CalibrationSource';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

/** Source selector and module-flash check from the same addressed receiving card. */
export interface ReceivingCardCalibrationInspection {
  readonly target: Readonly<ReceivingCardTarget>;
  readonly source: CalibrationSource;
  readonly flash: ModuleFlashInspection;
}

export interface CalibrationRestoreOptions {
  /** Save to the receiving card's SPI flash after loading into RAM. Defaults to false. */
  readonly persist?: boolean;
}

export interface CalibrationRestoreResult extends ReceivingCardCalibrationInspection {
  /** True when the save was acknowledged and the receiving card subsequently reported ready. */
  readonly persisted: boolean;
}

// CoefficientOperateController sends byte zero for CoefType.Common in both directions.
const normalBrightnessAndChroma = 0;
// UC_LightPlankFlash.CheckScannerIsFree allows eight minutes after either operation.
const coefficientTransferTimeoutMs = 480_000;

// A later flash check overwrites the result tables. Keep each inspection and any
// following load/save together for all callers sharing the connection.
const pendingCalibration = new WeakMap<SessionAPI['connection'], Promise<void>>();

function queueCalibration<T>(session: SessionAPI, operation: () => Promise<T>): Promise<T> {
  const previous = pendingCalibration.get(session.connection) ?? Promise.resolve();
  const result = previous.then(operation);
  pendingCalibration.set(
    session.connection,
    result.then(
      () => undefined,
      () => undefined,
    ),
  );
  return result;
}

async function inspectCard(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<ReceivingCardCalibrationInspection> {
  const source = await readCalibrationSource(session, target);
  const flash = await inspectModuleFlash(session, target);
  return { target, source, flash };
}

/**
 * Check the configured source and all module flash slots on one zero-based physical target.
 * The card runs a diagnostic command. The returned verification level distinguishes a
 * hardware check from an integrity check of normal brightness/chroma coefficients.
 * @see Nova.LCT.GigabitSystem.CorrectionConfig.dll — FlashCheckSyncService.ExecuteLightPlankVerifyPipeline
 */
export async function inspectReceivingCardCalibration(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<ReceivingCardCalibrationInspection> {
  const selected = { ...target };
  assertReceivingCardTarget(selected);
  return queueCalibration(session, () => inspectCard(session, selected));
}

async function transferCoefficients(
  session: SessionAPI,
  target: ReceivingCardTarget,
  request: Request<false>,
  stage: string,
): Promise<void> {
  request.timeout = CommandTimeOut.SENDER_SIMPLYCOMMAND_TIMEOUT;
  try {
    await session.connection.send(request);
    await waitForCalibrationReady(session, target, coefficientTransferTimeoutMs);
  } catch (cause) {
    throw new Error(
      `Could not confirm calibration ${stage} on ${target.sender}/${target.port}/${target.receivingCard}`,
      { cause },
    );
  }
}

async function saveActiveCoefficients(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<void> {
  const { sender, port, receivingCard } = target;
  const save = createSetCoefficientStore2SpiFlash(
    sender,
    port,
    receivingCard,
    false,
    normalBrightnessAndChroma,
  );
  await transferCoefficients(session, target, save, 'save to receiving-card flash');
}

/**
 * Save the active normal brightness/chroma coefficients from RAM to SPI flash on one
 * zero-based receiving card. Resolves after acknowledgement and readiness. Issues
 * the save once and leaves the LED modules untouched.
 * @see NovaLCT 5.9.4, Nova.LCT.GigabitSystem.CorrectionController.dll — CoefficientOperateController.SendCoefficientStore2SpiFlashCmd
 */
export async function persistReceivingCardCalibration(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<void> {
  const selected = { ...target };
  assertReceivingCardTarget(selected);
  return queueCalibration(session, () => saveActiveCoefficients(session, selected));
}

/**
 * Recheck one receiving card and load normal brightness/chroma coefficients from its
 * installed LED modules into RAM. With `persist: true`, also save them to that card's
 * SPI flash. Each write requires an acknowledgement and a subsequent readiness check.
 * A failed transfer rejects and may already have changed the card. Loads and saves
 * are issued once. The configured source selector and correction mode are preserved.
 * @see Nova.LCT.GigabitSystem.CorrectionController.dll — CoefficientOperateController.SendCoefficientReloadFromIIcFlashCmd and SendCoefficientStore2SpiFlashCmd
 */
export async function restoreReceivingCardCalibration(
  session: SessionAPI,
  target: ReceivingCardTarget,
  options: CalibrationRestoreOptions = {},
): Promise<CalibrationRestoreResult> {
  const selected = { ...target };
  assertReceivingCardTarget(selected);
  const { persist = false } = options;
  if (typeof persist !== 'boolean') throw new TypeError('Calibration persist must be a boolean');
  return queueCalibration(session, async () => {
    const inspection = await inspectCard(session, selected);
    const { sender, port, receivingCard } = selected;
    if (inspection.flash.status !== 'ready') {
      throw new Error(
        `Cannot restore calibration on ${sender}/${port}/${receivingCard}: ${inspection.flash.status}`,
      );
    }
    const load = createSetCoefficientReloadFromIIcFlash(
      sender,
      port,
      receivingCard,
      false,
      normalBrightnessAndChroma,
    );
    await transferCoefficients(session, selected, load, 'load from module flash');
    if (persist) await saveActiveCoefficients(session, selected);
    return { ...inspection, persisted: persist };
  });
}
