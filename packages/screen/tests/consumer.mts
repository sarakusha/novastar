import type { Duplex } from 'node:stream';

import { Connection, Session, type Packet } from '@novastar/codec';
import { ScreenConfigurator, setMapping, type SessionAPI } from '@novastar/screen';

declare const connection: Connection<Duplex>;

const session: SessionAPI = new ScreenConfigurator(connection).session;
const configurator = new ScreenConfigurator(new Session(connection));
const mapping: Promise<void> = configurator.setMapping(true);
const endMapping: Promise<void> = setMapping(session, false);
const read: Promise<number> = session.ReadIsHasDVI(0);
const tryRead: Promise<Packet | null> = configurator.session.tryReadIsHasDVI(0);

// @ts-expect-error This native method is outside the subset selected by screen.
session.ReadMGCoefData(0, 0, 0);

import {
  applyReceivingCardConfig,
  compileReceivingCardConfig,
  verifyReceivingCardConfig,
  type ReceivingCardVerification,
  loadReceivingCardConfig,
  loadScreenConfig,
  encodeScreenConfig,
  type ReceivingCardTarget,
} from '@novastar/screen';
const target: ReceivingCardTarget = { sender: 0, port: 1, receivingCard: 2 };
import { getScreenCabinets, runCabinetGroupTest, runCabinetTest, TestModeEnum, type ScreenCabinet } from '@novastar/screen';
const cabinets: ScreenCabinet[] = getScreenCabinets(configurator.screens[0]);
const mode: TestModeEnum = await configurator.readReceivingCardTestMode(target);
await configurator.setReceivingCardTestMode(target, mode);
await runCabinetTest(session, cabinets, { modes: [TestModeEnum.Red_Mode] });
await runCabinetGroupTest(session, cabinets, { durationMs: 250 });
// @ts-expect-error Freeze is not a temporary diagnostic pattern.
await configurator.identifyCabinet(target, { mode: TestModeEnum.OEFreeze });
const source = configurator.readCalibrationSource(target);
const calibration: import('@novastar/screen').ReceivingCardCalibrationInspection = await configurator.inspectReceivingCardCalibration(target);
const persisted: Promise<void> = configurator.persistReceivingCardCalibration(target);
const restored: import('@novastar/screen').CalibrationRestoreResult = await configurator.restoreReceivingCardCalibration(target, { persist: true });
const config = loadReceivingCardConfig('receiver.rcfgx');
config.property.Brightness = 128;
const compiled = compileReceivingCardConfig(config);
const compiledBytes: Buffer = compiled.encode();
const applied: Promise<void> = configurator.applyReceivingCardConfig(target, config);
const direct: Promise<void> = applyReceivingCardConfig(session, target, config);
const verification: ReceivingCardVerification = await verifyReceivingCardConfig(session, target, config);
const differences = (await configurator.verifyReceivingCardConfig(target, config)).comparisons;
const topology: Buffer = encodeScreenConfig(loadScreenConfig('screen.scr'));

import { exportOscfg, saveReceivingCardConfig, type OscfgExportResult } from '@novastar/screen';
const snapshot = await configurator.readReceivingCardConfig(target);
saveReceivingCardConfig('cabinet.rcfgx', snapshot);
const collected: ReadonlyMap<number, Buffer> = snapshot.registers;
const diagnostic = await configurator.diagnoseScreen({ receivingCards: [target], model: true });
const model = diagnostic.senders[0].receivingCards[0].model;
if (model?.outcome === 'ok') {
  const id: number = model.value.modelId;
  const models: readonly import('@novastar/screen').ReceivingCardModel[] = model.value.models;
  const gamma: boolean | undefined = models[0]?.supportsGammaTable;
  const hardware = model.value.hardwareId;
  if (hardware?.outcome === 'ok') {
    const hardwareId: number = hardware.value;
  }
}
import { analyzeScreenDiagnostics, type ScreenDiagnosticsSummary } from '@novastar/screen';
const summary: ScreenDiagnosticsSummary = analyzeScreenDiagnostics(diagnostic);
const compared = await configurator.diagnoseScreen({ previous: diagnostic, bitErrors: true });
const increased: number | undefined = compared.summary?.cardsWithNewErrors;
const status = diagnostic.senders[0].receivingCards[0].status;
if (status.outcome === 'negative-ack') console.log(status.ack);
const backup: OscfgExportResult = await exportOscfg(configurator, { receivingCards: [target] });
await configurator.preflightOscfgRestore(backup, { receivingCards: { targets: [target] } });
