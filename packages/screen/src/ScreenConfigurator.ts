// cspell:ignore ScanBoradParamAccessor Borad Cofig OSCFG Oscfg Mannual Readback
/* eslint-disable no-bitwise */
import { Duplex } from 'stream';

import {
  Connection,
  decodeUIntLE,
  delay,
  DeviceType,
  ErrorType,
  type Packet,
  Request,
  series,
} from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import { BaudRateTypeEnum } from '@novastar/native/BaudRateType';
import { GraphicsDVIPortInfo } from '@novastar/native/GraphicsDVIPortInfo';
import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { PortScanBoardInfo } from '@novastar/native/PortScanBoardInfo';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';
import type { SenderModulationInfo } from '@novastar/native/SenderModulationInfo';
import type { SenderRedundancyInfo } from '@novastar/native/SenderRedundancyInfo';
import { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
import SoftwareSpaceBaseAddress from '@novastar/native/SoftwareSpaceBaseAddress';
import SystemAddress from '@novastar/native/SystemAddress';
import { TestModeEnum } from '@novastar/native/TestMode';
import { VirtualModeTypeEnum } from '@novastar/native/VirtualModeType';
import createSetReturnFactoryValues from '@novastar/native/api/SetReturnFactoryValues';
import { makeStruct, UInt16 } from '@novastar/native/common';
import debugFactory from 'debug';
import range from 'lodash/range.js';

import ConfigurationError from './ConfigurationError';
import {
  type CabinetTestOptions,
  identifyCabinet,
  type IdentifyCabinetOptions,
  readReceivingCardTestMode,
  runCabinetGroupTest,
  runCabinetTest,
  setReceivingCardTestMode,
} from './CabinetTest';
import { IsSystemController } from './CustomTransform';
import { DeviceInfo } from './DeviceInfo';
import { DviScreenConfigInfo, DviScreenInfoFlag } from './DviScreenConfigInfo';
import { getScreenCabinets } from './getCabinetPosition';
import GetScreenSenderAddrInfo from './GetScreenSenderAddrInfo';
import { HWStatus } from './HWStatus';
import {
  decodeModulationInfo,
  encodeModulationInfo,
  ModulationInfoHeader,
  SenderModulationFlag,
} from './ModulationInfo';
import {
  decodeRedundancyInfo,
  encodeRedundancyInfo,
  normalizedRedundancy,
  ReduFlag,
  RedundancyInfo,
} from './RedundancyInfo';
import {
  persistReceivingCardConfig,
  readReceivingCardConfig,
  type ReceivingCardReadback,
} from './RcfgxReader';
import {
  exportOscfg,
  type OscfgController,
  type OscfgExportOptions,
  type OscfgRestoreOptions,
  preflightOscfgRestore,
  restoreOscfg,
  withOscfgAccess,
} from './Oscfg';
import type { OscfgConfig } from './OscfgFile';
import { applyReceivingCardParameters } from './RcfgxSender';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import { type ReceivingCardVerification, verifyReceivingCardParameters } from './RcfgxVerifier';
import type { SendParam } from './ScanBdRecordNoSendParams';
import { getReceivingCardParameters, type ReceivingCardConfig } from './ReceivingCardConfig';
import { ScreenConfigInfo } from './ScreenConfigInfo';
import {
  diagnoseReceivingCard,
  diagnoseScreen,
  type ReceivingCardDiagnosticsOptions,
  type ScreenDiagnosticsOptions,
  startBitErrorMeasurement,
} from './ScreenDiagnostics';
import { setMapping } from './ScreenMapping';
import { type CalibrationSource, readCalibrationSource } from './CalibrationSource';
import {
  type CalibrationRestoreOptions,
  inspectReceivingCardCalibration,
  persistReceivingCardCalibration,
  restoreReceivingCardCalibration,
} from './ReceivingCardCalibration';
import Session, { SessionAPI } from './Session';
import { prepareScreenSoftSpace, readSoftSpaceScreens } from './ScreenSoftSpace';
import {
  AllowedNames,
  crc8,
  isHorizontalConnection,
  isLeftConnection,
  isSimpleScreen,
  isTopConnection,
  itFirstNotNull,
  LEDDisplayInfo,
  minimax,
} from './common';
import { decodeScreenConfig, type ScrConfig } from './screenConfigFile';
import { firstTopologySender, readTopologyVirtualMode } from './TopologyVirtual';
import { screenCards } from './TopologyRegions';
import { cloneConfigValue } from './cloneConfigValue';
import { applyPreparedTopology, prepareLiveTopology } from './Topology';
import convertLEDDisplayInfoToScreenDataInSoftSpace from './convertLEDDisplayInfoToScreenDataInSoftSpace';
import convertScreenDataInSoftSpaceToLEDDisplayInfo from './convertScreenDataInSoftSpaceToLEDDisplayInfo';
import enumerateDevices from './enumerator';
import { getScreenLocation } from './getScreenLocation';
import packAndSortCabinets from './packAndSortCabinets';
import splitScreensByDevice from './splitScreensByDevice';

const debug = debugFactory('novastar:screen');
export const AllSenders = SystemAddress.SENDER_BROADCAST_ADDRESS;
export const AllPorts = SystemAddress.PORT_BROADCAST_ADDRESS;
export const AllScanBoards = SystemAddress.SCANBOARD_BROADCAST_ADDRESS;

type ConsolidatedResult = null | boolean;

const consolidateResults = (results: (ErrorType | null)[]): ConsolidatedResult =>
  results.every((res) => res == null) ? null : results.every((res) => res === ErrorType.Succeeded);

/** Raw overall, red, green, blue and virtual-red brightness bytes (0–255). */
export type BrightnessRGBV = {
  overall: number;
  red: number;
  green: number;
  blue: number;
  vRed: number;
};

type ReadFunction<T> = (SenderIndex: number, PortIndex: number, ScanIndex: number) => Promise<T>;

type WriteFunction<T> = (
  SenderIndex: number,
  PortIndex: number,
  ScanIndex: number,
  broadcast: boolean,
  value: T,
) => Promise<void>;

type ReadNames<T = number | Buffer> = AllowedNames<SessionAPI, ReadFunction<T>>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type WriteNames<T = any> = AllowedNames<SessionAPI, WriteFunction<T>>;

type FilterHasTry<T> = {
  [Key in keyof T]: Key extends string ? (`try${Key}` extends keyof T ? Key : never) : never;
};

type ValueType<T> = T extends WriteFunction<infer V> ? V : never;

type ValueTypeFromName<N extends WriteNames> = ValueType<SessionAPI[N]>;

/** Iterate over individual cards on a screen (default 0). An unsuccessful reply yields null. */
export type ScreenReadAsyncGenerator<T> = (screen?: number) => AsyncGenerator<T | null>;

/** Write to screen ports. An omitted index selects all senders. See the method's acknowledgement policy. */
export type ScreenWriter<T> = (value: T, screen?: number) => Promise<ConsolidatedResult>;

const firstCreator =
  <T>(genFactory: ScreenReadAsyncGenerator<T>) =>
  (screen?: number): Promise<T | null> => {
    const it = genFactory(screen);
    return itFirstNotNull(it);
  };

type Codec<I, O = I> = (value: I) => O;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const identity = <T>(value: any): T => value;

const stringConverter = (res: Packet): string => {
  const end = res.data.indexOf(0);
  return res.data.toString('utf8', 0, end < 0 ? res.data.length : end);
};

/** Discover sender topology and address receiving cards over an existing NovaStar session. */
export default class ScreenConfigurator {
  /** The session used for discovery and all hardware operations. */
  readonly session: SessionAPI;

  /**
   * Discover senders and load their topology, redundancy and modulation settings.
   * Senders that time out or reject Quick Config contribute no Quick Config screens.
   * If discovery fails, including a malformed successful Quick Config reply, the local lists are cleared.
   * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.LoadDviScreenInfoFromHW
   */
  reload: () => Promise<void> = this.queue(this.reloadImpl);

  /**
   * Save the current screen descriptions in the referenced senders' software space.
   * All images are prepared before the first write. A transport failure may leave a partial update.
   * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.SaveDviScreenInfoToHW
   */
  save: () => Promise<void> = this.queue(this.saveImpl);

  /**
   * Discover already-addressed senders and read the complete stored screen layout using read requests.
   * DSCI supplies the graphics input. NSSD and CABS use the NovaLCT graphics defaults (1440 × 900).
   * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.LoadDviScreenInfoFromHW
   */
  readTopology = this.queue(this.readTopologyImpl);

  /**
   * Read the configured coefficient source for one zero-based physical target.
   * Returns the decoded flash source and the raw byte, including unknown values.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadCoefficientSource
   */
  readCalibrationSource = (target: ReceivingCardTarget): Promise<CalibrationSource> =>
    this.#readCalibrationSource({ ...target });

  #readCalibrationSource = this.queue((target: ReceivingCardTarget) =>
    readCalibrationSource(this.session, target),
  );

  /**
   * Run module diagnostics and read the coefficient source on one physical card, before
   * or after discovery. Returns the verification level and individual module results.
   * @see Nova.LCT.GigabitSystem.CorrectionConfig.dll — FlashCheckSyncService.ExecuteLightPlankVerifyPipeline
   */
  inspectReceivingCardCalibration(target: ReceivingCardTarget) {
    return this.#inspectCalibration({ ...target });
  }

  #inspectCalibration = this.queue((target: ReceivingCardTarget) =>
    inspectReceivingCardCalibration(this.session, target),
  );

  /**
   * Save active normal brightness/chroma coefficients in the selected receiving card's
   * RAM to its SPI flash. Resolves after acknowledgement and readiness.
   * @see NovaLCT 5.9.4, Nova.LCT.GigabitSystem.CorrectionController.dll — CoefficientOperateController.SendCoefficientStore2SpiFlashCmd
   */
  persistReceivingCardCalibration(target: ReceivingCardTarget): Promise<void> {
    return this.#persistCalibration({ ...target });
  }

  #persistCalibration = this.queue((target: ReceivingCardTarget) =>
    persistReceivingCardCalibration(this.session, target),
  );

  /**
   * Check all installed module flash slots and load their normal brightness/chroma coefficients
   * into the selected card's RAM. Pass `{ persist: true }` to save them in the card's SPI flash.
   * Returns the preflight report and whether the save completed. A failed transfer rejects.
   * @see Nova.LCT.GigabitSystem.CorrectionController.dll — CoefficientOperateController.SendCoefficientReloadFromIIcFlashCmd and SendCoefficientStore2SpiFlashCmd
   */
  restoreReceivingCardCalibration(
    target: ReceivingCardTarget,
    options: CalibrationRestoreOptions = {},
  ) {
    return this.#restoreCalibration({ ...target }, { ...options });
  }

  #restoreCalibration = this.queue(
    (target: ReceivingCardTarget, options: CalibrationRestoreOptions) =>
      restoreReceivingCardCalibration(this.session, target, options),
  );

  /**
   * Show (true) or hide (false) each cabinet's Ethernet port and chain position on all
   * supporting receivers on this connection. Works without reload. The queued command
   * waits for acknowledgement and does not persist settings.
   * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScreenMappingAccessor.SetMapping
   */
  setMapping = this.queue((enabled: boolean) => setMapping(this.session, enabled));

  /**
   * Read one zero-based card's current mode without loading the topology or changing output.
   * Rejects unknown modes, bad acknowledgements and incomplete replies.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and ParseSelfTestMode
   */
  readReceivingCardTestMode(target: ReceivingCardTarget) {
    return this.#readTestMode({ ...target });
  }

  #readTestMode = this.queue((target: ReceivingCardTarget) =>
    readReceivingCardTestMode(this.session, target),
  );

  /**
   * Set and read back one zero-based receiver's mode. Leaves it active without saving to flash.
   * Rejects on a missing ACK or readback mismatch. A timeout leaves the actual result uncertain.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetSelfTestMode and ReadSelfTestMode
   */
  setReceivingCardTestMode(target: ReceivingCardTarget, mode: TestModeEnum) {
    return this.#setTestMode({ ...target }, mode);
  }

  #setTestMode = this.queue((target: ReceivingCardTarget, mode: TestModeEnum) =>
    setReceivingCardTestMode(this.session, target, mode),
  );

  /**
   * Highlight one zero-based card (default red for 1000 ms). Restores and verifies its
   * original mode even after cancellation. Rejects if the test or restoration fails.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and SetSelfTestMode
   */
  identifyCabinet(target: ReceivingCardTarget, options: IdentifyCabinetOptions = {}) {
    return this.#identify({ ...target }, { ...options });
  }

  #identify = this.queue((target: ReceivingCardTarget, options: IdentifyCabinetOptions) =>
    identifyCabinet(this.session, target, options),
  );

  /**
   * Test zero-based addresses sequentially (default RGB, 1000 ms per pattern). Each card
   * is restored and checked before the next. A different mode at the end of a hold,
   * cancellation or any failed step stops the sequence and rejects the promise.
   * A failed restoration reports the address and original mode in an AggregateError.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and SetSelfTestMode
   */
  runCabinetTest(targets: readonly ReceivingCardTarget[], options: CabinetTestOptions = {}) {
    return this.#testCabinets(
      runCabinetTest,
      targets.map((target) => ({ ...target })),
      { ...options, modes: options.modes?.slice() },
    );
  }

  /**
   * Hold each pattern across the selected zero-based receivers (default RGB, 1000 ms each).
   * Reads all originals before writing, verifies each unique address before and after the
   * shared hold, then restores every touched receiver even on cancellation or failure.
   * Rejects on error, with an AggregateError if restoration fails. No broadcast or flash save.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and SetSelfTestMode
   */
  runCabinetGroupTest(targets: readonly ReceivingCardTarget[], options: CabinetTestOptions = {}) {
    return this.#testCabinets(
      runCabinetGroupTest,
      targets.map((target) => ({ ...target })),
      { ...options, modes: options.modes?.slice() },
    );
  }

  #testCabinets = this.queue(
    (
      run: typeof runCabinetTest,
      targets: readonly ReceivingCardTarget[],
      options: CabinetTestOptions,
    ) => run(this.session, targets, options),
  );

  /**
   * Read status for one zero-based receiver. Set bitErrors to include its Ethernet counter.
   * Set model to include the model ID and probe the hardware ID for shared IDs with variants.
   * Both options default to false. The reads preserve the counter and skip sender discovery.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadAllStatus and ParseBitErrorRateData
   */
  diagnoseReceivingCard(
    target: ReceivingCardTarget,
    options: ReceivingCardDiagnosticsOptions = {},
  ) {
    return this.#diagnoseCard({ ...target }, { ...options });
  }

  #diagnoseCard = this.queue(
    (target: ReceivingCardTarget, options: ReceivingCardDiagnosticsOptions) =>
      diagnoseReceivingCard(this.session, target, options),
  );

  /**
   * Reset one zero-based receiver's Ethernet error counter and start measuring. Waits for the
   * addressed acknowledgement. Read the counter separately to check whether it is available.
   * @see NovaLCT 5.9.4, Nova.LCT.GigabitSystem.UI.BitErrorRateDetection.dll — Form_BitErrorRateMain.WriteIsClearAndOpenErrorBitEnable
   */
  startBitErrorMeasurement(target: ReceivingCardTarget) {
    return this.#startMeasurement({ ...target });
  }

  #startMeasurement = this.queue((target: ReceivingCardTarget) =>
    startBitErrorMeasurement(this.session, target),
  );

  /**
   * Probe the loaded senders and expected receiving cards, or sender 0 before discovery.
   * Explicit targets work without loading a topology. Only receiverCounts: 'refresh' starts a
   * measurement on the sender. Each physical address has its own outcome in the returned report.
   * Set bitErrors to include counters on responding receivers. The counters are never reset.
   * Set model to identify responding cards, including hardware variants for shared model IDs.
   * Set summary to include per-port observations. Pass previous to compare scans of the same
   * wiring. Neither option sends extra requests or starts a measurement.
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadControllerModelId, ReadAllStatus and ParseBitErrorRateData
   */
  diagnoseScreen(options: ScreenDiagnosticsOptions = {}) {
    return this.#diagnose(cloneConfigValue(options));
  }

  #diagnose = this.queue((options: ScreenDiagnosticsOptions) => {
    const senders =
      options.senders ??
      (options.receivingCards === undefined
        ? this.devices.flatMap((device, index) => (IsSystemController(device.model) ? [index] : []))
        : []);
    const selected = options.senders && new Set(options.senders);
    const receivingCards =
      options.receivingCards ??
      this.screens.flatMap((screen) =>
        screenCards(screen)
          .filter(({ sender }) => !selected || selected.has(sender))
          .map(({ sender, port, card }) => ({ sender, port, receivingCard: card })),
      );
    return diagnoseScreen(this.session, { ...options, senders, receivingCards });
  });

  private async readTopologyImpl(): Promise<ScrConfig> {
    await this.reloadImpl(false, true);
    const config: ScrConfig = {
      version: 1006,
      dviVersion: 1001,
      dviInfo: makeStruct(GraphicsDVIPortInfo, {}),
      ...this.#legacyTopology,
      screens: this.#screens,
      modulations: this.#modulations.length ? this.#modulations : this.#legacyTopology?.modulations,
    };
    return cloneConfigValue(config);
  }

  /**
   * Apply SCR geometry to previously discovered senders and their receiving cards. All requests
   * are prepared before the first write. A negative acknowledgement stops the transfer.
   * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScreenCofigAccessorNew.SendScreenInfoToHW
   */
  async applyTopology(config: ScrConfig): Promise<void> {
    return this.#applyLayout(cloneConfigValue(config));
  }

  #applyLayout = this.queue(async (config: ScrConfig) => {
    const prepared = await prepareLiveTopology(
      this.session,
      config,
      this.devices,
      normalizedRedundancy(this.reduList),
    );
    await applyPreparedTopology(this.session, prepared);
    this.#screens = config.screens;
  });

  /**
   * Save the supplied cabinet layout to the referenced senders' software space. The other NSSD
   * sections are preserved. Call applyTopology separately to update the active geometry.
   * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.SaveDviScreenInfoToHW
   */
  async persistTopology(config: ScrConfig): Promise<void> {
    return this.#persistLayout(cloneConfigValue(config.screens));
  }

  #persistLayout = this.queue((screens: LEDDisplayInfo[]) => this.writeScreenDescriptions(screens));

  /** Export selected live receiver configurations and the screen layout in a NovaLCT OSCFG backup. */
  exportOscfg(options?: OscfgExportOptions) {
    return exportOscfg(this, options);
  }

  /** Check the selected backup sections and physical targets before a restore, using only reads. */
  preflightOscfgRestore(config: OscfgConfig, options: OscfgRestoreOptions) {
    return preflightOscfgRestore(this, config, options);
  }

  /** Restore explicitly selected OSCFG sections and, when requested, persist their settings. */
  restoreOscfg(config: OscfgConfig, options: OscfgRestoreOptions): Promise<void> {
    return restoreOscfg(this, config, options);
  }

  /** @internal Serialize a complete backup operation with the other queued configuration transfers. */
  [withOscfgAccess]<T>(operation: (controller: OscfgController) => Promise<T>): Promise<T> {
    // The scoped getters must see newly discovered devices after readTopology replaces the cache.
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const controller = this;
    return this.queue(() =>
      operation({
        session: this.session,
        get devices() {
          return controller.devices;
        },
        get reduList() {
          return controller.reduList;
        },
        readTopology: () => this.readTopologyImpl(),
        onTopologyApplied: (config) => {
          this.#screens = config.screens;
        },
        prepareTopologyPersistence: (config) => this.prepareScreenDescriptions(config.screens),
      }),
    )();
  }

  /**
   * Apply the RCFGX BIN, including supported edits, to one physical card using native writes.
   * The target and compiled records are captured before the transfer enters the queue.
   * Sender, port and receivingCard must be explicit, zero-based indices.
   * A device error stops the sequence. Earlier writes may already be active.
   * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScanBoradParamAccessor.SendConfigArray
   */
  applyReceivingCardConfig = async (
    target: ReceivingCardTarget,
    config: ReceivingCardConfig,
  ): Promise<void> => {
    const selected = { ...target };
    assertReceivingCardTarget(selected);
    return this.#applyToCard(selected, getReceivingCardParameters(config));
  };

  #applyToCard = this.queue((target: ReceivingCardTarget, records: SendParam[]) =>
    applyReceivingCardParameters(this.session, target, records),
  );

  /**
   * Compare one addressed card's active parameters with the effective writes in a sendable RCFGX.
   * The target and expected records are captured when called. Skipped bytes and differences are
   * listed separately in the report. This queued operation only reads the card.
   * @see ScanBoardFormatPainter.dll — FormatPainter.ReadFormatPainterData
   */
  async verifyReceivingCardConfig(
    target: ReceivingCardTarget,
    config: ReceivingCardConfig,
  ): Promise<ReceivingCardVerification> {
    const selected = { ...target };
    assertReceivingCardTarget(selected);
    return this.#verifyCard(selected, config.getParameters());
  }

  #verifyCard = this.queue((target: ReceivingCardTarget, records: SendParam[]) =>
    verifyReceivingCardParameters(this.session, target, records),
  );

  /**
   * Read the active register configuration of one zero-based physical target for RCFGX export.
   * See observed for decoded XML fields and registers for the data returned by hardware.
   * Confirmed echoes are listed in echoedRegisters and omitted from the sendable configuration.
   * @see NovaLCT 5.9.4, ScanBoardFormatPainter.dll — ScannerReaderOperate.ReadScanBorad / GetScannerBinData
   */
  readReceivingCardConfig = (target: ReceivingCardTarget): Promise<ReceivingCardReadback> =>
    this.#readCard({ ...target });

  #readCard = this.queue((target: ReceivingCardTarget) =>
    readReceivingCardConfig(this.session, target),
  );

  /**
   * Store this card's active parameters in SPI flash, resolving on acknowledgement.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetParameterStore2SpiFlash
   */
  persistReceivingCardConfig = (target: ReceivingCardTarget): Promise<void> =>
    this.#persistCard({ ...target });

  #persistCard = this.queue((target: ReceivingCardTarget) =>
    persistReceivingCardConfig(this.session, target),
  );

  /**
   * Yield hardware status and monitoring values from each card on the screen.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadAllStatus
   */
  ReadHWStatus: ScreenReadAsyncGenerator<ReturnType<HWStatus['toJSON']>> = this.createReadGenerator(
    'ReadAllStatus',
    (res) => new HWStatus(res.data).toJSON(),
  );

  /**
   * Yield the MCU program remarks of each receiving card as UTF-8.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadScanner_McuProgramRemarks
   */
  ReadReceivingCardMCURemarks = this.createReadGenerator(
    'ReadScanner_McuProgramRemarks',
    stringConverter,
  );

  /**
   * Yield the FPGA program remarks of each receiving card as UTF-8.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadScanner_FPGAProgramRemarks
   */
  ReadReceivingCardFPGARemarks = this.createReadGenerator(
    'ReadScanner_FPGAProgramRemarks',
    stringConverter,
  );

  /**
   * Yield the driver chip type reported by each card.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadDriverType
   */
  ReadChipType = this.createReadGenerator('ReadDriverType', decodeUIntLE);

  /** Return the first reported driver chip type, or null. */
  ReadFirstChipType = firstCreator(this.ReadChipType);

  /**
   * Set overall brightness to 0–100 percent (clamped).
   * A screen index selects its primary ports. The default (-1) broadcasts to all senders.
   * Resolves to null after the command acknowledgements or when there are no ports.
   * All selected ports are attempted. Transport errors, timeouts and negative replies
   * reject the operation, with an AggregateError for multiple failures.
   * @see NovaLCT 5.9.4, Nova.LCT.GigabitSystem.DisplayAdjustment.dll — UC_MannualAdjust.SendBrightnessData
   * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetGlobalBrightness
   */
  WriteBrightness: ScreenWriter<number> = this.createWriter('SetGlobalBrightness', (percent) =>
    Math.ceil((minimax(0, 100, percent) * 255) / 100),
  );

  /**
   * Yield each card’s overall brightness in percent, rounded to two decimal places.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadGlobalBrightness
   */
  ReadBrightness: ScreenReadAsyncGenerator<number> = this.createReadGenerator(
    'ReadGlobalBrightness',
    (res) => Math.round((decodeUIntLE(res) * 10000) / 255) / 100,
  );

  /** Return the first available overall brightness in percent, or null. */
  ReadFirstBrightness = firstCreator(this.ReadBrightness);

  /**
   * Set the receiving-card self-test mode on all senders or the ports of one screen.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetSelfTestMode
   */
  WriteDisplayMode: ScreenWriter<TestModeEnum> = this.queue(this.createWriter('SetSelfTestMode'));

  /**
   * Yield the self-test mode reported by each card.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode
   */
  ReadDisplayMode = this.createReadGenerator('ReadSelfTestMode', decodeUIntLE);

  /** Return the first reported self-test mode, or null. */
  ReadFirstDisplayMode = firstCreator(this.ReadDisplayMode);

  /**
   * Yield the gamma exponent reported by each card in steps of 0.1.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadGamma
   */
  ReadGamma: ScreenReadAsyncGenerator<number> = this.createReadGenerator(
    'ReadGamma',
    (res) => decodeUIntLE(res) / 10,
  );

  /** Return the first reported gamma exponent, or null. */
  ReadFirstGamma = firstCreator(this.ReadGamma);

  /**
   * Yield the five raw brightness bytes for each card.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadAllBrightnessInfo
   */
  ReadRGBVBrightness: ScreenReadAsyncGenerator<BrightnessRGBV> = this.createReadGenerator(
    'ReadAllBrightnessInfo',
    (res) => {
      const [overall, red, green, blue, vRed] = res.data;
      return {
        overall,
        red,
        green,
        blue,
        vRed,
      } as BrightnessRGBV;
    },
  );

  /** Return the first available set of five raw brightness values, or null. */
  ReadFirstRGBVBrightness = firstCreator(this.ReadRGBVBrightness);

  /**
   * Set the gamma exponent in steps of 0.1 on all senders or the ports of one screen.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetGamma
   */
  WriteGamma: ScreenWriter<number> = this.createWriter('SetGamma', (gamma) => (gamma * 10) & 0xff);

  /** Return the first valid ambient-light reading from sender 0, or null. */
  ReadFirstFuncCardLightSensor = firstCreator(this.ReadAllFuncCardLightSensor.bind(this));

  /**
   * Read one function card’s light sensor. Sender, port and card default to 0.
   * Returns twice the raw sensor value, or null for a failed or invalid reply.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.FuncCard_ReadOutDeviceValue_1
   */
  ReadFuncCardLightSensor = this.queue(this.readFuncCardLightSensorImpl);

  #ready = Promise.resolve();

  #devices: DeviceInfo[] = [];

  #screens: LEDDisplayInfo[] = [];

  // Legacy DSCI retains graphics geometry and file extensions; newer software spaces store cabinets.
  #legacyTopology?: ScrConfig;

  #reduList: Required<SenderRedundancyInfo>[] = [];

  #modulations: Required<SenderModulationInfo>[] = [];

  constructor(connection: Connection<Duplex>);

  constructor(session: SessionAPI);

  constructor(arg: SessionAPI | Connection<Duplex>) {
    // Native methods extend the Session prototype of the codec they import.
    // A second copy can also silently drop requests created by this copy.
    const connection = 'connection' in arg ? arg.connection : arg;
    if (connection && 'stream' in connection && !(connection instanceof Connection))
      throw new TypeError(
        'ScreenConfigurator and its connection must use the same copy of @novastar/codec',
      );
    this.session = arg instanceof Connection ? new Session(arg) : arg;
    if (this.session instanceof Session && typeof this.session.SetGlobalBrightness !== 'function')
      throw new TypeError(
        'Missing @novastar/native session methods. Check for duplicate copies of @novastar/codec',
      );
  }

  /** Senders found by the last reload, indexed by device address. */
  get devices(): ReadonlyArray<Readonly<DeviceInfo>> {
    return this.#devices;
  }

  /** Screen layouts assembled by the last reload. Their indices select screen operations. */
  get screens(): ReadonlyArray<Readonly<LEDDisplayInfo>> {
    return this.#screens;
  }

  /** Stored REDU mappings in NovaLCT's one-based sender and port numbering. */
  get reduList(): ReadonlyArray<Readonly<Required<SenderRedundancyInfo>>> {
    return this.#reduList;
  }

  /** Sender modulation records discovered during reload. */
  get modulations(): ReadonlyArray<Readonly<Required<SenderModulationInfo>>> {
    return this.#modulations;
  }

  /**
   * List physical card addresses, grid positions and absolute pixel rectangles for a loaded
   * screen (zero-based, default 0). Skips empty grid slots and does not contact the controller.
   * @see getScreenCabinets
   */
  getScreenCabinets(screen = 0) {
    const layout = this.screens[screen];
    if (!layout) throw new TypeError(`Invalid screen index: ${screen}`);
    return getScreenCabinets(layout);
  }

  /** Clear cached devices, screens, redundancy and modulation without device I/O. */
  reset(): void {
    this.#devices = [];
    this.#legacyTopology = undefined;
    this.#screens = [];
    this.#reduList = [];
    this.#modulations = [];
  }

  /**
   * Resolve a screen index to its primary ports and optional redundancy addresses.
   * Read mode returns each physical card. Write mode returns one group per output port.
   * A write to -1 selects all senders, ports and cards.
   */
  GetScreenAllPort(
    screen: number,
    toRead = false,
  ): {
    SenderIndex: number;
    PortIndex: number;
    ScanIndex: number;
    SlaveSenderIndex?: number;
    SlavePortIndex?: number;
  }[] {
    if (!toRead && screen === -1)
      return [
        {
          SenderIndex: AllSenders,
          PortIndex: AllPorts,
          ScanIndex: AllScanBoards,
        },
      ];
    if (toRead && this.screens.length === 0) return [];
    const scr = this.screens[screen];
    if (!scr) throw new TypeError(`Invalid screen index: ${screen}`);
    const redundancy = normalizedRedundancy(this.reduList);
    const ports = new Map<string, { SenderIndex: number; PortIndex: number; cards: Set<number> }>();
    for (const { sender: SenderIndex, port: PortIndex, receivingCard } of getScreenCabinets(scr)) {
      const key = `${SenderIndex}:${PortIndex}`;
      const entry = ports.get(key) ?? { SenderIndex, PortIndex, cards: new Set<number>() };
      entry.cards.add(receivingCard);
      ports.set(key, entry);
    }
    return [...ports.values()].flatMap(({ SenderIndex, PortIndex, cards }) => {
      const { SlaveSenderIndex, SlavePortIndex } =
        redundancy.find(
          (item) => item.MasterPortIndex === PortIndex && item.MasterSenderIndex === SenderIndex,
        ) ?? {};
      const indices = toRead ? [...cards].sort((a, b) => a - b) : [AllScanBoards];
      return indices.map((ScanIndex) => ({
        SenderIndex,
        PortIndex,
        SlaveSenderIndex,
        SlavePortIndex,
        ScanIndex,
      }));
    });
  }

  /**
   * Write five raw brightness bytes on the ports of screen 0 by default. Pass -1 for all senders.
   * Returns true for all successful replies, null for no replies, or false otherwise.
   */
  async WriteRGBVBrightness(
    { overall, red, green, blue, vRed }: BrightnessRGBV,
    screen = 0,
  ): Promise<null | boolean> {
    const addresses = this.GetScreenAllPort(screen);
    const value = Buffer.from([overall, red, green, blue, vRed]);
    const results = await series(addresses, async (address) => {
      const req = new Request(value);
      req.address = AddressMapping.AllBrightnessInfoAddr;
      req.deviceType = DeviceType.ReceivingCard;
      req.destination = address.SenderIndex;
      req.port = address.PortIndex;
      req.rcvIndex = address.ScanIndex;
      const res = await this.session.connection.trySend(req);
      return res && res.ack;
    });
    return consolidateResults(results);
  }

  /**
   * Request a factory reset on the sender (default 0) with a 60-second timeout.
   * Rejects non-integer, out-of-range and broadcast addresses before sending.
   * Returns the device acknowledgement code, or null on timeout.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetReturnFactoryValues
   */
  async FactoryReset(sender = 0): Promise<ErrorType | null> {
    if (!Number.isInteger(sender) || sender < 0 || sender >= AllSenders) {
      throw new RangeError(`Invalid sender: ${sender}`);
    }
    const request = createSetReturnFactoryValues(sender, false, 0);
    request.timeout = 60_000;
    return (await this.session.connection.trySend(request))?.ack ?? null;
  }

  /**
   * Send the dead-pixel removal command to every sender, port and card.
   * Returns true for a successful ACK, false for a device error or null on timeout.
   */
  async SendRemoveDeadPixels(): Promise<boolean | null> {
    const req = new Request([2]);
    req.address = AddressMapping.ErrorPoint16259Addr;
    req.deviceType = DeviceType.ReceivingCard;
    req.destination = AllSenders;
    req.port = AllPorts;
    req.rcvIndex = AllScanBoards;
    const res = await this.session.connection.trySend(req);
    return res && res.ack === ErrorType.Succeeded;
  }

  /**
   * Check DVI input on one sender (default 0). Returns false for no signal or an error ACK,
   * and null on timeout or a malformed successful reply.
   * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadIsHasDVI
   */
  async ReadHasDVISignalIn(device = 0): Promise<boolean | null> {
    const res = await this.session.tryReadIsHasDVI(device);
    if (!res) return null;
    if (res.ack !== ErrorType.Succeeded) return false;
    if (res.data.length !== AddressMapping.IsHasDVISignalOccupancy) return null;
    return res.data[0] !== 0;
  }

  /** Read function card 0 on each port of sender 0. Before discovery, scan four ports. */
  async *ReadAllFuncCardLightSensor(): AsyncGenerator<number | null> {
    const { portCount = 4 } = this.devices[0] ?? [];
    for (let PortIndex = 0; PortIndex < portCount; PortIndex += 1) {
      yield this.ReadFuncCardLightSensor(0, PortIndex, 0);
    }
  }

  protected async readFuncCardLightSensorImpl(
    senderIndex = 0,
    portIndex = 0,
    cardIndex = 0,
  ): Promise<number | null> {
    const data = Buffer.from([
      cardIndex,
      BaudRateTypeEnum.BT_115200bps,
      0,
      0,
      0x55,
      0xaa,
      1,
      2,
      0x80,
      0xff,
      0x81,
    ]);
    const req = new Request(data);
    req.address = AddressMapping.FuncCard_WriteOutDeviceAddr;
    req.deviceType = DeviceType.FunctionCard;
    req.destination = senderIndex;
    req.port = portIndex;
    req.rcvIndex = cardIndex;
    let res = await this.session.connection.trySend(req);
    if (!res || res.ack !== 0) return null;
    res = await this.session.tryFuncCard_ReadOutDeviceValue_1(senderIndex, portIndex, cardIndex);
    if (
      !res ||
      res.ack !== 0 ||
      res.data.length !== 5 ||
      res.data[0] !== 1 ||
      res.data[1] !== 2 ||
      crc8(res.data.slice(1, -1)) !== res.data[4] ||
      (res.data[2] & 0x80) === 0
    )
      return null;
    return (((res.data[2] & 0x7f) << 8) + res.data[3]) * 2;
  }

  protected createReadGenerator<N extends ReadNames, T>(
    name: N,
    decoder: (res: Packet) => T,
  ): ScreenReadAsyncGenerator<T> {
    return {
      async *[name](this: ScreenConfigurator, screen = 0): AsyncGenerator<Awaited<T> | null> {
        const addresses = this.GetScreenAllPort(screen, true);
        for (const address of addresses) {
          const { SenderIndex, PortIndex, ScanIndex } = address;
          yield this.session[`try${name}`](SenderIndex, PortIndex, ScanIndex).then((res) =>
            !res || res.ack !== 0 ? null : decoder(res),
          );
        }
      },
    }[name].bind(this);
  }

  protected createWriter<N extends FilterHasTry<SessionAPI>[WriteNames], I = ValueTypeFromName<N>>(
    name: N,
    encoder: Codec<I, ValueTypeFromName<N>> = identity,
  ): ScreenWriter<I> {
    return {
      async [name](this: ScreenConfigurator, value: I, screen = -1): Promise<ConsolidatedResult> {
        const addresses = this.GetScreenAllPort(screen);
        const val = encoder(value) as never;
        if (name === 'SetGlobalBrightness') {
          // NovaLCT requests a reply even for the group address. The transport
          // serializes serial/USB transfers and allows independent TCP writes.
          const writes = await Promise.allSettled(
            addresses.map(async ({ SenderIndex, PortIndex, ScanIndex }) =>
              this.session.SetGlobalBrightness(SenderIndex, PortIndex, ScanIndex, false, val),
            ),
          );
          const failures: Error[] = [];
          for (const result of writes) {
            if (result.status === 'rejected') {
              const { reason } = result;
              failures.push(reason instanceof Error ? reason : new Error(String(reason)));
            }
          }
          if (failures.length === 1) throw failures[0];
          if (failures.length > 1) throw new AggregateError(failures, 'Brightness writes failed');
          return null;
        }
        const results = await series(addresses, ({ SenderIndex, PortIndex, ScanIndex }) =>
          this.session[`try${name}`](SenderIndex, PortIndex, ScanIndex, val),
        );
        return consolidateResults(results);
      },
    }[name].bind(this);
  }

  protected queue<Args extends unknown[], R>(
    func: (this: ScreenConfigurator, ...args: Args) => Promise<R>,
  ): (...args: Args) => Promise<R> {
    return (...args) => {
      const result = this.#ready.then(() => func.apply(this, args));
      this.#ready = result.then(
        () => undefined,
        () => undefined,
      );
      return result;
    };
  }

  /**
   * ScreenInfoAccessor::LoadDviScreenInfoFromHW
   * NovaLCT::FormMain::OnEquipmentChangeEvent
   */
  protected async reloadImpl(setSortOrder = true, readVirtualModes = false): Promise<void> {
    this.reset();
    const previousLength = this.session.connection.maxLength;
    const sections = new Map<number, ScreenDataInSoftSpace[]>();
    const nssdSenders = new Set<number>();
    try {
      this.#devices = await enumerateDevices(this.session, setSortOrder);
      await series(this.devices, async ({ maxPackageSize, model }, index) => {
        if (!IsSystemController(model)) return;
        this.session.connection.maxLength = maxPackageSize;
        await this.readBase(index, sections, nssdSenders);
        await this.readRedundancy(index);
        await this.readModulation(index);
      });
      this.#screens.push(
        ...packAndSortCabinets(sections).map(convertScreenDataInSoftSpaceToLEDDisplayInfo),
      );
      if (readVirtualModes) {
        const modes = new Map<number, Awaited<ReturnType<typeof readTopologyVirtualMode>>>();
        for (const screen of this.#screens) {
          const sender = firstTopologySender(screen);
          if (sender === undefined || !nssdSenders.has(sender)) continue;
          let mode = modes.get(sender);
          if (!mode) {
            // eslint-disable-next-line no-await-in-loop
            mode = await readTopologyVirtualMode(this.session, sender);
            modes.set(sender, mode);
          }
          screen.VirtualModeParams = cloneConfigValue(mode);
        }
      }
    } catch (error) {
      this.reset();
      throw error;
    } finally {
      this.session.connection.maxLength = previousLength;
    }
  }

  /** ScreenInfoAccessor.SaveDviScreenInfoToHW and NewSoftSpaceBasicAccessor. */
  protected async saveImpl(): Promise<void> {
    return this.writeScreenDescriptions(this.screens);
  }

  private async writeScreenDescriptions(
    screens: readonly Readonly<LEDDisplayInfo>[],
  ): Promise<void> {
    const write = await this.prepareScreenDescriptions(screens);
    return write();
  }

  private async prepareScreenDescriptions(
    layouts: readonly Readonly<LEDDisplayInfo>[],
  ): Promise<() => Promise<void>> {
    const groups = splitScreensByDevice(layouts.map(convertLEDDisplayInfoToScreenDataInSoftSpace));
    const targets = Array.from(groups, ([sender, screens]) => {
      const device = this.devices[sender];
      if (
        !Number.isInteger(sender) ||
        sender >= AllSenders ||
        !device ||
        !IsSystemController(device.model)
      )
        throw new RangeError(`Invalid topology sender: ${sender}`);
      return { sender, screens, maxLength: device.maxPackageSize };
    });
    const previousLength = this.session.connection.maxLength;
    try {
      const images = await series(targets, async ({ sender, screens, maxLength }) => {
        this.session.connection.maxLength = maxLength;
        return prepareScreenSoftSpace(this.session, sender, screens);
      });
      return async () => {
        const prior = this.session.connection.maxLength;
        try {
          await series(targets, async ({ sender, maxLength }, index) => {
            this.session.connection.maxLength = maxLength;
            const image = images[index];
            await this.session.SetSender_ScreenConfigFlagSpace(sender, false, [85, 0]);
            await this.session.SetSender_SoftwareSpace(sender, false, image, image.length, 0);
          });
        } finally {
          this.session.connection.maxLength = prior;
        }
      };
    } finally {
      this.session.connection.maxLength = previousLength;
    }
  }

  protected async saveRedundancy(index: number): Promise<void> {
    const data = encodeRedundancyInfo(this.reduList);
    await this.session.SetSender_SoftwareSpace(
      index,
      false,
      data,
      data.length,
      SoftwareSpaceBaseAddress.REDUNDANCY_BASE_ADDRESS,
    );
  }

  /**
   * @deprecated The old XML sender only implemented the setup registers. Use the addressed
   * RCFGX BIN transfer for a complete configuration. This hook rejects before touching hardware.
   */
  protected async sendParametersToScanBoardGroupImpl(
    _scanBdProperty: Readonly<ScanBoardProperty>,
    _isSmartMode = false,
    _isSmartNoSend = true,
    _senderIndex: number = AllSenders,
    _portIndex: number = AllPorts,
    _scanBdIndex: number = AllScanBoards,
  ): Promise<void> {
    throw new Error('Sending XML-derived receiving-card settings requires a compiled RCCB');
  }

  /**
   * Nova.LCT.GigabitSystem.LEDConfigAccessor
   *
   * Nova.LCT.GigabitSystem.HWConfigAccessor::PollingScannerParam
   *
   * ScannerPropertyAccessor::StartPollingScannerAccessor
   * @protected
   */
  protected async ExecuteCheck(req: Readonly<Request>): Promise<void> {
    const { destination, port, rcvIndex } = req;
    let attempts = 20;
    while (attempts > 0) {
      // ReadRegisterState
      // eslint-disable-next-line no-await-in-loop
      const res = await this.session.tryReadScannerFunctionInfo(
        destination === AllSenders ? 0 : destination,
        port === AllPorts ? 0 : port,
        rcvIndex === AllScanBoards ? 0 : rcvIndex,
      );
      if (res?.ack === ErrorType.Succeeded) return;
      attempts -= 1;
      // eslint-disable-next-line no-await-in-loop
      if (attempts) await delay(400);
    }
    throw new Error('Hardware timeout');
  }

  /**
   * Nova.LCT.GigabitSystem.CommonInfoAccessor, RedundancyInfoAccessor
   */
  private async readRedundancy(index: number): Promise<void> {
    const info = new RedundancyInfo(
      await this.session.ReadSender_SoftwareSpace(
        index,
        RedundancyInfo.baseSize,
        SoftwareSpaceBaseAddress.REDUNDANCY_BASE_ADDRESS,
      ),
    );
    debug(`redundancyHeader: ${info.header} (${info.length})`);
    if (info.header !== ReduFlag || info.length === 0) return;
    const data = await this.session.ReadSender_SoftwareSpace(
      index,
      RedundancyInfo.baseSize + info.length,
      SoftwareSpaceBaseAddress.REDUNDANCY_BASE_ADDRESS,
    );
    const reduList = decodeRedundancyInfo(data);
    this.#reduList = index === 0 ? reduList : this.#reduList.concat(reduList);
    debug(`redundancy: ${JSON.stringify(this.reduList)}`);
  }

  private async readModulation(index = 0): Promise<void> {
    const data = await this.session.ReadSender_SoftwareSpace(
      index,
      ModulationInfoHeader.baseSize,
      SoftwareSpaceBaseAddress.MODULATION_BASE_ADDRESS,
    );
    const header = new ModulationInfoHeader(data);
    if (header.header !== SenderModulationFlag || header.length === 0) return;
    const total = header.length + ModulationInfoHeader.baseSize;
    const buf = await this.session.ReadSender_SoftwareSpace(
      index,
      total,
      SoftwareSpaceBaseAddress.MODULATION_BASE_ADDRESS,
    );
    const modulations = decodeModulationInfo(buf);
    this.#modulations = index === 0 ? modulations : this.#modulations.concat(modulations);
    debug(`modulations: ${JSON.stringify(this.modulations)}`);
  }

  private async saveModulation(index: number): Promise<void> {
    const data = encodeModulationInfo(this.modulations);
    await this.session.SetSender_SoftwareSpace(
      index,
      false,
      data,
      data.length,
      SoftwareSpaceBaseAddress.MODULATION_BASE_ADDRESS,
    );
  }

  private async readBase(
    index: number,
    sections: Map<number, ScreenDataInSoftSpace[]>,
    nssdSenders: Set<number>,
  ) {
    debug(`try readBase:${index}`);
    const spaceHeader = await this.session.ReadSender_SoftwareSpace(
      index,
      512, // HEADER_LENGTH
      SoftwareSpaceBaseAddress.BASE_ADDRESS,
    );
    /**
     * ScreenInfoAccessor::OnReadSpaceTypeCompleted
     */
    const header = spaceHeader.slice(0, 4).toString('ascii');
    debug(`readBase: ${header}`);
    switch (header) {
      case 'NSSD':
      case 'CABS':
        if (header === 'NSSD') nssdSenders.add(index);
        sections.set(index, await readSoftSpaceScreens(this.session, index, spaceHeader));
        return;
      case DviScreenInfoFlag:
        return this.ReadDviScreenInfo(spaceHeader, index);
      case '\x00\x00\x00\x00': // Quick Config
        return this.ReadSenderScreenConfigInfo(index);
      default:
        throw new TypeError('Unknown header type');
    }
  }

  /**
   * Nova.GigabitController.FrmSysConfigMode
   */
  private async SetScreenALLWidth(): Promise<boolean | null> {
    const results = await series(this.screens, (scr) => {
      const location = getScreenLocation(scr);
      const senders = GetScreenSenderAddrInfo(scr);
      return series(senders, ({ SenderIndex }) =>
        this.session.trySetSenderVideoEnclosingMode(
          SenderIndex,
          location.rightBottom.x,
          location.rightBottom.y,
        ),
      );
    });
    return consolidateResults(results.flat(1));
  }

  private async ReadDviScreenInfo(header: Buffer, index: number): Promise<void> {
    debug(`${DviScreenInfoFlag}: ReadDviScreenInfo`);
    if (header.length < DviScreenConfigInfo.baseSize)
      throw new TypeError('Invalid DviScreenConfigInfo header length');
    const dsci = new DviScreenConfigInfo(header.slice(0, DviScreenConfigInfo.baseSize));
    const { dviInfoLength, screenInfoLength, adjustInfoLength } = dsci;
    const data = await this.session.ReadSender_SoftwareSpace(
      index,
      DviScreenConfigInfo.baseSize + dviInfoLength + screenInfoLength + adjustInfoLength,
      SoftwareSpaceBaseAddress.BASE_ADDRESS,
    );
    const decoded = decodeScreenConfig(data);
    this.#legacyTopology ??= decoded;
    const { screens } = decoded;
    this.#screens = index === 0 ? screens : this.#screens.concat(screens);
  }

  private async ReadSenderScreenConfigInfo(index: number): Promise<void> {
    debug('0000: ReadSenderScreenConfigInfo');
    const res = await this.session.tryReadSender_ScreenConfigSpace(index);
    // Some senders do not support Quick Config. Never interpret their error payload as a layout.
    if (res?.ack !== ErrorType.Succeeded) return;
    if (res.data.length !== AddressMapping.Sender_ScreenConfigSpaceOccupancy) {
      throw new RangeError('Invalid Quick Config response length');
    }
    const {
      Type,
      ScanBdCols,
      ScanBdRows,
      CabinetsPerPort,
      PixelColsInScanBd,
      PixelRowsInScanBd,
      ConnectType,
      X,
      Y,
    } = new ScreenConfigInfo(res.data);
    switch (Type) {
      case 1: {
        if (!ScanBdCols || !ScanBdRows || !CabinetsPerPort) throw new Error('Invalid screen cfg');
        const total = ScanBdRows * ScanBdCols;
        const portCount = Math.ceil(total / CabinetsPerPort);
        if (CabinetsPerPort % (isHorizontalConnection(ConnectType) ? ScanBdCols : ScanBdRows) !== 0)
          throw new ConfigurationError('Invalid cabinetsPerPort');
        let portCols: number;
        let portRows: number;
        let ports: PortScanBoardInfo[];
        if (isHorizontalConnection(ConnectType)) {
          portCols = 1;
          portRows = portCount;
          const getRow = (row: number) =>
            minimax(0, ScanBdRows, isTopConnection(ConnectType) ? row : ScanBdRows - row);
          const rowsPerPort = CabinetsPerPort / ScanBdCols;
          ports = range(portCount).map<PortScanBoardInfo>((PortIndex) => {
            const extremes = [
              getRow(PortIndex * rowsPerPort),
              getRow((PortIndex + 1) * rowsPerPort),
            ];
            return makeStruct(PortScanBoardInfo, {
              PortIndex,
              ConnectType,
              ScanBdBegColNo: 0,
              ScanBdEndColNo: ScanBdCols,
              ScanBdBegRowNo: Math.min(...extremes),
              ScanBdEndRowNo: Math.max(...extremes),
            });
          });
        } else {
          portCols = portCount;
          portRows = 1;
          const getCol = (col: number) =>
            minimax(0, ScanBdCols, isLeftConnection(ConnectType) ? col : ScanBdCols - col);
          const colsPerPort = CabinetsPerPort / ScanBdRows;
          ports = range(portCount).map<PortScanBoardInfo>((PortIndex) => {
            const extremes = [
              getCol(PortIndex * colsPerPort),
              getCol((PortIndex + 1) * colsPerPort),
            ];
            return makeStruct(PortScanBoardInfo, {
              PortIndex,
              ConnectType,
              ScanBdBegRowNo: 0,
              ScanBdEndRowNo: ScanBdRows,
              ScanBdBegColNo: Math.min(...extremes),
              ScanBdEndColNo: Math.max(...extremes),
            });
          });
        }
        const screens = [
          makeStruct(SimpleLEDDisplayInfo, {
            Type: LEDDisplyTypeEnum.SimpleSingleType,
            PixelColsInScanBd,
            PixelRowsInScanBd,
            ScanBdCols,
            ScanBdRows,
            PortCols: portCols,
            PortRows: portRows,
            SenderIndex: index,
            X,
            Y,
            VirtualMode: VirtualModeTypeEnum.Disable,
            PortScanBdInfoList: ports,
          }),
        ];
        this.#screens = index === 0 ? screens : this.#screens.concat(screens);
        break;
      }
      case 3: {
        if (this.#screens.length === 1) {
          const [screen] = this.#screens;
          if (isSimpleScreen(screen) && UInt16.is(X) && UInt16.is(Y)) {
            screen.X = X;
            screen.Y = Y;
          }
        }
        break;
      }
      case 5:
        break;
      default:
        throw new TypeError('Invalid screen config type');
    }
    debug(`screens: ${JSON.stringify(this.screens)}`);
  }
}
