import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link DisplayAutoBrightMapping}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:76166
 */
export const DisplayAutoBrightMapping = t.partial(
  {
    EnvironmentBright: common.Int32, // #76171
    DisplayBright: common.Int32, // #76184
  },
  'DisplayAutoBrightMapping',
);
export interface DisplayAutoBrightMapping extends t.TypeOf<typeof DisplayAutoBrightMapping> {}
