import { ModulationModeTypeEnum } from '@novastar/native/ModulationModeType';
import { SenderModulationInfo } from '@novastar/native/SenderModulationInfo';
import { makeStruct } from '@novastar/native/common';
import { Struct, typed } from 'typed-struct';

import { crc16 } from './common';

export const SenderModulationFlag = 'SSPE';
export const SenderModulationDataVer = 1002;

const ModulationMode = new Struct('ModulationMode')
  .UInt8('mode', typed<ModulationModeTypeEnum>())
  .back(0)
  .seek(128)
  .compile();

const ModulationInfo = new Struct('ModulationInfo')
  .UInt8('portIndex')
  .back(0)
  .seek(128)
  .StructArray('modes', ModulationMode)
  .compile();

export const ModulationInfoHeader = new Struct('ModulationInfoHeader')
  .String('header', {
    encoding: 'ascii',
    length: SenderModulationFlag.length,
  })
  .UInt16LE('version')
  .UInt16LE('crc')
  .UInt16LE('length')
  .UInt8('count')
  .back(0)
  .seek(256)
  .Buffer('data')
  .compile();

const useDistributor = [ModulationModeTypeEnum.OneToEight, ModulationModeTypeEnum.TwoToFour];

export const decodeModulationInfo = (buf: Buffer): Required<SenderModulationInfo>[] => {
  const header = new ModulationInfoHeader(buf);
  if (crc16(buf.slice(ModulationInfoHeader.getOffsetOf('crc') + 2), 0) !== header.crc)
    throw new Error('Invalid ModulationInfoHeader crc');
  const result: Required<SenderModulationInfo>[] = [];
  let offset = 0;
  for (let SenderIndex = 0; SenderIndex < header.count; SenderIndex += 1) {
    if (offset >= header.length) throw new RangeError('Truncated sender modulation');
    const portIndex = header.data[offset];
    const length = ModulationInfo.baseSize + ModulationMode.baseSize * portIndex;
    if (offset + length > header.data.length) throw new RangeError('Truncated modulation modes');
    const record = header.data.subarray(offset, offset + length);
    const info = new ModulationInfo(record).toJSON();
    const modes = info.modes.map(({ mode }) => mode);
    result.push(
      makeStruct(SenderModulationInfo, {
        SenderIndex,
        PortIndex: info.portIndex,
        ModulationModeTypeInfoList: modes,
        IsUseDistributor: modes.some((mode) => useDistributor.includes(mode)),
      }),
    );
    offset += length;
  }
  return result;
};

export const encodeModulationInfo = (
  modulations: ReadonlyArray<Required<SenderModulationInfo>>,
  previous?: Buffer,
): Buffer => {
  const length = modulations.reduce(
    (acc, item) =>
      acc +
      ModulationInfo.baseSize +
      item.ModulationModeTypeInfoList.length * ModulationMode.baseSize,
    0,
  );
  const original: Buffer[] = [];
  let previousEnd = ModulationInfoHeader.baseSize;
  if (previous?.length) {
    for (let i = 0; i < previous[10]; i += 1) {
      const start = previousEnd;
      previousEnd += (1 + previous[start]) * ModulationMode.baseSize;
      original.push(previous.subarray(start, previousEnd));
    }
  }
  const suffix = previous?.subarray(previousEnd);
  const totalLength = length + (suffix?.length ?? 0);
  if (totalLength > 65535 || modulations.length > 255)
    throw new RangeError('Modulation section is too large');
  const infoHeader = new ModulationInfoHeader(ModulationInfoHeader.baseSize + totalLength);
  previous?.copy(ModulationInfoHeader.raw(infoHeader), 0, 0, ModulationInfoHeader.baseSize);
  suffix?.copy(infoHeader.data, length);
  ModulationInfoHeader.raw(infoHeader).write(SenderModulationFlag, 'ascii');
  infoHeader.length = totalLength;
  infoHeader.version = previous?.length ? previous.readUInt16LE(4) : SenderModulationDataVer;
  infoHeader.count = modulations.length;
  for (let index = 0, offset = 0; index < modulations.length; index += 1) {
    const { ModulationModeTypeInfoList, PortIndex, SenderIndex } = modulations[index];
    if (SenderIndex !== index || PortIndex !== ModulationModeTypeInfoList.length)
      throw new RangeError('Modulation sender or port count does not match the record');
    const size =
      ModulationInfo.baseSize + ModulationMode.baseSize * ModulationModeTypeInfoList.length;
    const info = new ModulationInfo(infoHeader.data.slice(offset, offset + size));
    original[index]?.copy(infoHeader.data, offset, 0, size);
    info.portIndex = ModulationModeTypeInfoList.length;
    ModulationModeTypeInfoList.forEach((mode, i) => {
      info.modes[i].mode = mode;
    });
    offset += size;
  }
  const raw = ModulationInfoHeader.raw(infoHeader);
  infoHeader.crc = crc16(raw.slice(ModulationInfoHeader.getOffsetOf('crc') + 2), 0);
  return raw;
};
