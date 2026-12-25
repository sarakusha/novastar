import type { Duplex } from 'node:stream';

import codec = require('@novastar/codec');
import screen = require('@novastar/screen');

declare const connection: codec.Connection<Duplex>;

const session: screen.SessionAPI = new screen.ScreenConfigurator(connection).session;
const configurator = new screen.ScreenConfigurator(new codec.Session(connection));
const mapping: Promise<void> = screen.setMapping(session, true);
const endMapping: Promise<void> = configurator.setMapping(false);
const read: Promise<number> = session.ReadIsHasDVI(0);
const tryRead: Promise<codec.Packet | null> = configurator.session.tryReadIsHasDVI(0);

// @ts-expect-error This native method is outside the subset selected by screen.
session.ReadMGCoefData(0, 0, 0);

const target: screen.ReceivingCardTarget = { sender: 0, port: 1, receivingCard: 2 };
const cabinets: screen.ScreenCabinet[] = configurator.getScreenCabinets();
const currentMode: Promise<screen.TestModeEnum> = screen.readReceivingCardTestMode(session, target);
const identify: Promise<void> = screen.identifyCabinet(session, target, { durationMs: 200 });
const sequence: Promise<void> = configurator.runCabinetTest(cabinets, { modes: [screen.TestModeEnum.Red_Mode] });
const group: Promise<void> = configurator.runCabinetGroupTest(cabinets);
const source = configurator.readCalibrationSource(target);
const calibration: Promise<screen.ReceivingCardCalibrationInspection> = screen.inspectReceivingCardCalibration(session, target);
const persisted: Promise<void> = screen.persistReceivingCardCalibration(session, target);
const restored: Promise<screen.CalibrationRestoreResult> = screen.restoreReceivingCardCalibration(session, target);
const config = screen.loadReceivingCardConfig('receiver.rcfgx');
const applied: Promise<void> = configurator.applyReceivingCardConfig(target, config);
const direct: Promise<void> = screen.applyReceivingCardConfig(session, target, config);
const topology: Buffer = screen.encodeScreenConfig(screen.loadScreenConfig('screen.scr'));

async function readAndSaveCard() {
  const report = await configurator.diagnoseScreen({ summary: true, model: true });
  const { model } = await screen.diagnoseReceivingCard(session, target, { model: true });
  if (model?.outcome === 'ok') {
    const info: screen.ReceivingCardIdentification = model.value;
    const models: readonly screen.ReceivingCardModel[] = info.models;
    const names: string[] = models.map((candidate) => candidate.name);
  }
  const ports: readonly screen.PortDiagnostics[] = screen.analyzeScreenDiagnostics(report).ports;
  const snapshot = await screen.readReceivingCardConfig(session, target);
  screen.saveReceivingCardConfig('cabinet.rcfgx', snapshot);
  const layout: screen.ScrConfig = await configurator.readTopology();
  await configurator.applyTopology(layout);
  const backup: screen.OscfgConfig = screen.loadOscfg('backup.oscfg');
  await screen.preflightOscfgRestore(configurator, backup, { topology: true });
}
