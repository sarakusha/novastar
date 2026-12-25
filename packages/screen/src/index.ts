// cspell:ignore Oscfg Readback
export { default as ScreenConfigurator } from './ScreenConfigurator';

export type { BrightnessRGBV, ScreenReadAsyncGenerator, ScreenWriter } from './ScreenConfigurator';
export type { DeviceInfo } from './DeviceInfo';
export * from './HWStatus';
export { readCalibrationSource } from './CalibrationSource';
export type { CalibrationSource } from './CalibrationSource';
export {
  inspectReceivingCardCalibration,
  persistReceivingCardCalibration,
  restoreReceivingCardCalibration,
} from './ReceivingCardCalibration';
export type {
  CalibrationRestoreOptions,
  CalibrationRestoreResult,
  ReceivingCardCalibrationInspection,
} from './ReceivingCardCalibration';
export type { ModuleFlashInspection, ModuleFlashSlot } from './CalibrationModules';
export { setMapping } from './ScreenMapping';
export { analyzeScreenDiagnostics } from './analyzeScreenDiagnostics';
export type {
  BitErrorComparison,
  PortDiagnostics,
  ScreenDiagnosticsSummary,
} from './analyzeScreenDiagnostics';
export { TestModeEnum } from '@novastar/native/TestMode';
export {
  identifyCabinet,
  readReceivingCardTestMode,
  runCabinetGroupTest,
  runCabinetTest,
  setReceivingCardTestMode,
} from './CabinetTest';
export type {
  CabinetTestOptions,
  CabinetTestPattern,
  CabinetTestStep,
  IdentifyCabinetOptions,
} from './CabinetTest';
export {
  diagnoseReceivingCard,
  diagnoseScreen,
  startBitErrorMeasurement,
} from './ScreenDiagnostics';
export type {
  BitErrorProbe,
  DiagnosticProbe,
  ReceivingCardDiagnosticsOptions,
  ReceivingCardDiagnostic,
  ReceivingCardIdentification,
  ReceiverCountDiagnostic,
  ReceiverCountStatus,
  ReceiverPortCount,
  ScreenDiagnosticsOptions,
  ScreenDiagnosticsReport,
  SenderDiagnostic,
} from './ScreenDiagnostics';
export {
  isSimpleScreen,
  isStandardScreen,
  isComplexScreen,
  isHorizontalConnection,
  isLeftConnection,
  isTopConnection,
  hasProps,
  itAll,
  itFirstNotNull,
} from './common';
export type { LEDDisplayInfo } from './common';
export type { PortCount } from './CustomTransform';
export { AudioControlModeEnum } from '@novastar/native/AudioControlMode';
export { DviSelectModeEnum } from '@novastar/native/DviSelectMode';
export { HDEnableModeEnum } from '@novastar/native/HDEnableMode';
export { VedioSelectModeEnum } from '@novastar/native/VedioSelectMode';
export type { ReceivingCardModel } from '@novastar/native/ReceivingCardModels';
export type { SenderModulationInfo } from '@novastar/native/SenderModulationInfo';
export type { SenderRedundancyInfo } from '@novastar/native/SenderRedundancyInfo';
export { ScanBoardConnectTypeEnum } from '@novastar/native/ScanBoardConnectType';
export { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
export { StandardLEDDisplayInfo } from '@novastar/native/StandardLEDDisplayInfo';
export { ZoomTypeEnum } from '@novastar/native/ZoomType';

export type { API, SessionAPI } from './Session';

export {
  decodeScreenConfig,
  loadScreenConfig,
  encodeScreenConfig,
  saveScreenConfig,
} from './screenConfigFile';
export type { ScrConfig } from './screenConfigFile';

export {
  decodeSystemConfig,
  loadSystemConfig,
  encodeSystemConfig,
  saveSystemConfig,
} from './SystemConfigFile';
export type { SystemParameterConfig } from '@novastar/native/SystemParameterConfig';
export {
  ReceivingCardConfig,
  compileReceivingCardConfig,
  decodeReceivingCardConfig,
  loadReceivingCardConfig,
  encodeReceivingCardConfig,
  saveReceivingCardConfig,
  getReceivingCardParameters,
} from './ReceivingCardConfig';
export type { ReceivingCardConfigSaveOptions } from './ReceivingCardConfig';
export type { SendParam } from './ScanBdRecordNoSendParams';
export { loadScanBoardConfig } from './configs';

export { getScreenLocation } from './getScreenLocation';

export { default as getCabinetPosition, getScreenCabinets } from './getCabinetPosition';
export type { CabinetPosition, ScreenCabinet } from './getCabinetPosition';

export {
  decodeNcpConfig,
  decodeReceivingCardFirmware,
  inspectNcpConfig,
  loadNcpConfig,
  loadNcpConfigInfo,
  rewriteNcpDataGroupOrder,
  saveNcpDataGroupOrder,
} from './NcpConfig';
export type {
  NcpCabinetBaseInfo,
  NcpCabinetConfig,
  NcpConfig,
  NcpConfigInfo,
  NcpReceivingCardFirmware,
  ReceivingCardFirmwareFile,
  ReceivingCardFirmwareInfo,
} from './NcpConfig';
export { getNcpDataGroupMapping, reorderNcpDataGroupBlocks } from './NcpDataGroupMapping';
export type { NcpDataGroupBlock, NcpDataGroupMapping } from './NcpDataGroupMapping';
export { sendNcpCabinetConfig } from './NcpSender';
export type { NcpSendOptions, NcpSendProgress, NcpTarget } from './NcpSender';

export { verifyReceivingCardConfig } from './RcfgxVerifier';
export type {
  ReceivingCardComparison,
  ReceivingCardSkippedRange,
  ReceivingCardVerification,
} from './RcfgxVerifier';
export { applyReceivingCardConfig } from './RcfgxSender';
export type { ReceivingCardTarget } from './ReceivingCardTarget';

export {
  readReceivingCardConfig,
  readReceivingCardRegisters,
  persistReceivingCardConfig,
} from './RcfgxReader';
export type { ReceivingCardReadback, ReceivingCardRegisters } from './RcfgxReader';
export type { ReceivingCardReadbackProperty } from './ReceivingCardPropertyReadback';

export { loadOscfg, saveOscfg, decodeOscfg, encodeOscfg } from './OscfgFile';
export type {
  OscfgConfig,
  OscfgReceivingCardGroup,
  OscfgSenderConfig,
  OscfgVersion,
} from './OscfgFile';
export { exportOscfg, preflightOscfgRestore, restoreOscfg } from './Oscfg';
export type {
  OscfgController,
  OscfgExportOptions,
  OscfgExportResult,
  OscfgRestoreOptions,
  OscfgRestorePlan,
} from './Oscfg';
