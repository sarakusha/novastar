import * as t from 'io-ts';
/**
 * Codec for interface {@link ScanBoardVersionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:40803
 */
export const ScanBoardVersionInfo = t.partial(
  {
    ScanBoardName: t.string, // #40804
    ProgramVersion: t.string, // #40806
  },
  'ScanBoardVersionInfo',
);
export interface ScanBoardVersionInfo extends t.TypeOf<typeof ScanBoardVersionInfo> {}
