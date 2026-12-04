// cspell:ignore RCCB
import { ExtractType, Struct } from 'typed-struct';

import { ScanBdRecordNoSendParams, SendParam } from './ScanBdRecordNoSendParams';
import { crc16 } from './common';
import findKnownAddresses from './findKnownAddresses';

export const ScannerBinDataFlag = 'RCCB';
const scannerBinSignature = Buffer.from(ScannerBinDataFlag, 'ascii');

/**
 * RCCB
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

export const decodeScannerBinData = (buffer: Buffer): SendParam[] => {
  // typed-struct initializes string decoding asynchronously.
  if (!buffer.subarray(0, scannerBinSignature.length).equals(scannerBinSignature)) {
    throw new Error('Invalid ScannerBinData header');
  }
  const { crc: binCrc, length, data } = new ScannerBinData(buffer);
  if (length !== buffer.length) throw new Error('Invalid ScannerBinData length');
  if (crc16(data, 0x5555) !== binCrc) throw new Error('Invalid ScannerBinData CRC');
  const params: SendParam[] = [];
  const dataLength = length - ScannerBinData.baseSize;
  for (let offset = 0; offset < dataLength;) {
    const {
      address,
      data: paramData,
      delay,
      length: paramLength,
      pollingTime,
      pollingWaitTime,
      size,
    } = new ScanBdRecordNoSendParams(data.slice(offset));
    if (size !== ScanBdRecordNoSendParams.baseSize + paramLength || offset + size > dataLength) {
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
