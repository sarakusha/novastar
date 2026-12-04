// cspell:ignore GetScanBordInfo
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';

import { loadReceivingCardConfig } from './ReceivingCardConfig';
import type { SendParam } from './ScanBdRecordNoSendParams';
import { decodeScannerBinData } from './ScannerBinData';

/**
 * Read the native scan-board properties and register records from an RCFGX file.
 * The tuple form returns an empty list for XML-only files. Use loadReceivingCardConfig
 * when editing the archive or applying its original BIN to a card.
 * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — RcfgxOperation.GetScanBordInfo
 */
export const loadScanBoardConfig = (
  pathname: string,
): readonly [ScanBoardProperty, SendParam[]] => {
  const config = loadReceivingCardConfig(pathname);
  const binary = config.binary;
  return [config.property, binary ? decodeScannerBinData(binary) : []];
};

export { loadSystemConfig } from './SystemConfigFile';
export { decodeScreenConfig, loadScreenConfig } from './screenConfigFile';
export type { ScrConfig } from './screenConfigFile';
