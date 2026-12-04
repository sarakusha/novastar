import { series } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';
import SoftwareSpaceBaseAddress from '@novastar/native/SoftwareSpaceBaseAddress';
import { isLeft } from 'fp-ts/lib/Either.js';
import * as t from 'io-ts';

import { FileInfoObject, FileInfoObjectList, ScreenFileType, ScreenFileVersion } from './FileInfo';
import type { SessionAPI } from './Session';
import {
  ParamSize,
  SoftwareSpaceHeader,
  SoftwareSpaceHeaderFlag,
  SoftwareSpaceHeaderVersion,
} from './SoftwareSpaceHeader';
import { crc16, pack, unpack } from './common';

const headerSize = 512;
const directoryOffset = 1024;
const filesOffset = 8192;
const spaceLimit = SoftwareSpaceBaseAddress.REDUNDANCY_BASE_ADDRESS;
const screenList = t.type({ ScreenDataInSoftSpace: t.array(ScreenDataInSoftSpace) });
const checksum = (data: Buffer) => crc16(data, 0x55aa);
const isScreen = (info: FileInfoObject) =>
  info.FileType === ScreenFileType && info.Version === ScreenFileVersion;

async function readDirectory(session: SessionAPI, sender: number, header: Buffer) {
  if (header.length !== headerSize) throw new Error('Invalid NSSD header size');
  const fields = new SoftwareSpaceHeader(header);
  if (
    fields.header.toString('latin1') !== SoftwareSpaceHeaderFlag ||
    fields.version !== SoftwareSpaceHeaderVersion ||
    fields.paramSize !== ParamSize ||
    checksum(header.subarray(6)) !== fields.crc
  )
    throw new Error('Invalid NSSD header');
  const length = fields.compressedSize;
  if (!length || length > filesOffset - directoryOffset)
    throw new Error('Invalid NSSD directory size');
  const params = await session.ReadSender_SoftwareSpace(sender, ParamSize, headerSize);
  if (
    params.length !== ParamSize ||
    params.readUInt16LE() !== 5 ||
    checksum(params) !== fields.paramCRC
  )
    throw new Error('Invalid NSSD compression parameters');
  const data = await session.ReadSender_SoftwareSpace(sender, length, directoryOffset);
  if (data.length !== length || checksum(data) !== fields.fileInfoCRC)
    throw new Error('Invalid NSSD directory checksum');
  const directory = JSON.parse(await unpack(params.subarray(2), fields.fileInfoSize, data));
  if (!FileInfoObjectList.is(directory)) throw new Error('Invalid NSSD section directory');
  return directory;
}

async function readSection(session: SessionAPI, sender: number, info: FileInfoObject) {
  const offset = info.Addr - AddressMapping.Sender_SoftwareSpaceAddr;
  if (
    !Number.isSafeInteger(offset) ||
    offset < filesOffset ||
    !Number.isSafeInteger(info.DestLength) ||
    info.DestLength < 0 ||
    info.DestLength > spaceLimit - offset
  )
    throw new Error('Invalid NSSD section range');
  const data = await session.ReadSender_SoftwareSpace(sender, info.DestLength, offset);
  if (data.length !== info.DestLength || checksum(data) !== info.CheckSum)
    throw new Error('Invalid NSSD section checksum');
  return data;
}

/**
 * Read the topology section selected by ScreenInfoAccessor in NovaLCT.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — ScreenInfoAccessor.NewSoftSpaceReadCompeleteCallBack
 */
export async function readSoftSpaceScreens(session: SessionAPI, sender: number, header: Buffer) {
  const directory = await readDirectory(session, sender, header);
  const screens: ScreenDataInSoftSpace[] = [];
  for (const info of directory.SectionFormat.filter(isScreen)) {
    // eslint-disable-next-line no-await-in-loop
    const data = await readSection(session, sender, info);
    // eslint-disable-next-line no-await-in-loop
    const decoded = screenList.decode(
      JSON.parse(await unpack(info.DecompressProps, info.SrcLength, data)),
    );
    if (isLeft(decoded)) throw new Error('Invalid NSSD screen list');
    screens.push(...decoded.right.ScreenDataInSoftSpace);
  }
  return screens;
}

/**
 * Build the NSSD layout used by NovaLCT, retaining compressed sections owned by other accessors.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — NewSoftSpaceBasicAccessor.CompressFile and ConstructSpaceHeader
 */
export async function prepareScreenSoftSpace(
  session: SessionAPI,
  sender: number,
  screens: ScreenDataInSoftSpace[],
) {
  const header = await session.ReadSender_SoftwareSpace(sender, headerSize, 0);
  const signature = header.toString('latin1', 0, 4);
  const nssd = signature === 'NSSD';
  if (
    header.length !== headerSize ||
    (!nssd && signature !== 'DSCI' && header.readUInt32LE() !== 0)
  )
    throw new Error('Unsupported sender software space');
  const directory = nssd ? await readDirectory(session, sender, header) : { SectionFormat: [] };
  const src = Buffer.from(
    JSON.stringify({
      ScreenDataInSoftSpace: screens.map((screen) => ({
        ...screen,
        DVIlist: ScreenDataInSoftSpace.encode(screen).DVIlist,
      })),
    }),
  );
  const [props, payload] = await pack(src);
  const screenInfo = {
    FileType: ScreenFileType,
    Version: ScreenFileVersion,
    SrcLength: src.length,
    DestLength: payload.length,
    DecompressProps: props,
    CheckSum: checksum(payload),
  };
  if (directory.SectionFormat.filter(isScreen).length > 1)
    throw new Error('Ambiguous NSSD screen sections');
  const sections = await series(directory.SectionFormat, async (info) => {
    const original = await readSection(session, sender, info);
    return isScreen(info)
      ? { info: { ...info, ...screenInfo }, data: payload }
      : { info, data: original };
  });
  if (!directory.SectionFormat.some(isScreen))
    sections.push({ info: { ...screenInfo, Addr: 0 }, data: payload });

  let offset = filesOffset;
  const entries = sections.map(({ info, data }) => {
    const Addr = AddressMapping.Sender_SoftwareSpaceAddr + offset;
    offset += data.length;
    return { ...info, Addr };
  });
  const dir = Buffer.from(JSON.stringify({ ...directory, SectionFormat: entries }));
  const [dirProps, packedDir] = await pack(dir);
  if (offset > spaceLimit || packedDir.length > filesOffset - directoryOffset)
    throw new RangeError('Configuration exceeds sender software space');
  const image = Buffer.alloc(offset);
  if (nssd) header.copy(image);
  const fields = new SoftwareSpaceHeader(image);
  fields.header.write(SoftwareSpaceHeaderFlag, 'ascii');
  fields.version = SoftwareSpaceHeaderVersion;
  fields.paramSize = ParamSize;
  image.writeUInt16LE(5, headerSize);
  image.write(dirProps, headerSize + 2, 'latin1');
  fields.paramCRC = checksum(image.subarray(headerSize, headerSize + ParamSize));
  fields.compressedSize = packedDir.length;
  fields.fileInfoSize = dir.length;
  fields.fileInfoCRC = checksum(packedDir);
  fields.crc = checksum(image.subarray(6, headerSize));
  packedDir.copy(image, directoryOffset);
  sections.forEach(({ data }, index) =>
    data.copy(image, entries[index].Addr - AddressMapping.Sender_SoftwareSpaceAddr),
  );
  return image;
}
