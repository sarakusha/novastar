// cspell:ignore RCCB Borad
import { ExtractType, Struct } from 'typed-struct';

import { ScanBdRecordNoSendParams, SendParam } from './ScanBdRecordNoSendParams';
import { crc16 } from './common';
import findKnownAddresses from './findKnownAddresses';

export const ScannerBinDataFlag = 'RCCB';
const scannerBinSignature = Buffer.from(ScannerBinDataFlag, 'ascii');

/**
 * The fixed RCCB header and register records stored after it.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `BackUpFileSaver.GetScannerBinData`.
 */
export const ScannerBinData = new Struct('ScannerBinData')
  .String('header', 'ascii', ScannerBinDataFlag.length)
  .UInt32LE('length')
  .UInt16LE('crc')
  .UInt16LE('version', 1001)
  .seek(52)
  .Buffer('data')
  .compile();

export type ScannerBinData = ExtractType<typeof ScannerBinData, false>;

/**
 * Validate and decode RCCB records in file order, including their encoded delays.
 * @see `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll`, `ScanBoradParamAccessor.SendConfigArray`.
 * @see `NcpManager.dll`, `NCPFileHelper.SendConfigArray` for polling metadata.
 */
export const decodeScannerBinData = (buffer: Buffer): SendParam[] => {
  // typed-struct initializes string decoding asynchronously.
  if (
    buffer.length < ScannerBinData.baseSize ||
    !buffer.subarray(0, scannerBinSignature.length).equals(scannerBinSignature)
  ) {
    throw new Error('Invalid ScannerBinData header');
  }
  const { crc: binCrc, length, data } = new ScannerBinData(buffer);
  if (length !== buffer.length) throw new Error('Invalid ScannerBinData length');
  if (crc16(data, 0x5555) !== binCrc) throw new Error('Invalid ScannerBinData CRC');
  const params: SendParam[] = [];
  const dataLength = length - ScannerBinData.baseSize;
  for (let offset = 0; offset < dataLength;) {
    if (dataLength - offset < ScanBdRecordNoSendParams.baseSize) {
      throw new Error('Invalid ScannerBinData record');
    }
    const {
      address,
      data: paramData,
      delay,
      length: paramLength,
      pollingTime,
      pollingWaitTime,
      size,
    } = new ScanBdRecordNoSendParams(data.slice(offset));
    if (
      size !== ScanBdRecordNoSendParams.baseSize + paramLength ||
      offset + size > dataLength ||
      address + paramLength > 0x1_0000_0000
    ) {
      throw new Error('Invalid ScannerBinData record');
    }
    const name = findKnownAddresses(address);
    params.push({
      address,
      data: Buffer.from(paramData.slice(0, paramLength)),
      delay,
      pollingTime,
      pollingWaitTime,
      name,
    });
    offset += size;
  }
  return params;
};
