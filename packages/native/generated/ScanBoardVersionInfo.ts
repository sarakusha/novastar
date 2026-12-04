import * as t from 'io-ts';
/**
 * Codec for interface {@link ScanBoardVersionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:38567
 */
export const ScanBoardVersionInfo = t.partial(
  {
    ScanBoardName: t.string, // #38570
    ProgramVersion: t.string, // #38572
  },
  'ScanBoardVersionInfo',
);
export interface ScanBoardVersionInfo extends t.TypeOf<typeof ScanBoardVersionInfo> {}
