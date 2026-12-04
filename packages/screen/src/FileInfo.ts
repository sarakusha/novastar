// noinspection SpellCheckingInspection

import * as t from 'io-ts';

export const ScreenFileType = 'ScreenDataType';
export const ScreenFileVersion = '1001';

/**
 * Nova.LCT.GigabitSystem.CommonInfoAccessor.dll
 *
 * Nova.LCT.GigabitSystem.CommonInfoAccessor::FileInfoObject
 */
export const FileInfoObject = t.type({
  FileType: t.string,
  Addr: t.number,
  SrcLength: t.number,
  DestLength: t.number,
  CheckSum: t.number,
  Version: t.string,
  DecompressProps: t.string,
});

export type FileInfoObject = t.TypeOf<typeof FileInfoObject>;

export const FileInfoObjectList = t.type({
  SectionFormat: t.array(FileInfoObject),
});

export type FileInfoObjectList = t.TypeOf<typeof FileInfoObjectList>;
