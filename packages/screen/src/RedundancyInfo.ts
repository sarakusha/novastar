import { SenderRedundancyInfo } from '@novastar/native/SenderRedundancyInfo';
import { makeStruct } from '@novastar/native/common';
import { Struct } from 'typed-struct';

import { crc16 } from './common';

export const ReduFlag = 'REDU';
export const ReduDataVer = 1001;

const RedundancyItem = new Struct('RedundancyItem')
  .UInt32LE('MasterSenderIndex')
  .UInt32LE('MasterPortIndex')
  .UInt32LE('SlaveSenderIndex')
  .UInt32LE('SlavePortIndex')
  .compile();

export const RedundancyInfo = new Struct('RedundancyInfo')
  .String('header', ReduFlag.length, 'ascii')
  .UInt16LE('version')
  .UInt16LE('crc')
  .UInt16LE('length')
  .StructArray('items', RedundancyItem)
  .compile();

export type RedundancyInfo = InstanceType<typeof RedundancyInfo>;

const dataOffset = RedundancyInfo.getOffsetOf('crc') + 2;

export const decodeRedundancyInfo = (data: Buffer): Required<SenderRedundancyInfo>[] => {
  const { crc: crcInfo, items } = new RedundancyInfo(data).toJSON();
  if (crc16(data.slice(dataOffset), 0) !== crcInfo) throw new Error('Invalid RedundancyInfo crc');
  return items.map((item) => makeStruct(SenderRedundancyInfo, item));
};

export const encodeRedundancyInfo = (
  reduList: ReadonlyArray<Required<SenderRedundancyInfo>>,
): Buffer => {
  const length = reduList.length * RedundancyItem.baseSize;
  const info = new RedundancyInfo(RedundancyInfo.baseSize + length);
  info.header = ReduFlag;
  info.version = ReduDataVer;
  info.length = length;
  reduList.forEach((item, index) => {
    Object.assign(info.items[index], item);
  });
  const raw = RedundancyInfo.raw(info);
  info.crc = crc16(raw.slice(dataOffset), 0);
  return raw;
};

/** Translate the stored one-based NovaLCT REDU entries to physical addresses used by native requests.
 * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — UC_SendCardBackupRestore.ReduInfoReduce
 */
export const normalizedRedundancy = (
  rows: readonly Readonly<Required<SenderRedundancyInfo>>[],
): Required<SenderRedundancyInfo>[] =>
  rows.map((row) => ({
    MasterSenderIndex: row.MasterSenderIndex - 1,
    MasterPortIndex: row.MasterPortIndex - 1,
    SlaveSenderIndex: row.SlaveSenderIndex - 1,
    SlavePortIndex: row.SlavePortIndex - 1,
  }));
