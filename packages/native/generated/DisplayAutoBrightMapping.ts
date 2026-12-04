import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link DisplayAutoBrightMapping}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:73541
 */
export const DisplayAutoBrightMapping = t.partial(
  {
    EnvironmentBright: common.Int32, // #73548
    DisplayBright: common.Int32, // #73561
  },
  'DisplayAutoBrightMapping',
);
export interface DisplayAutoBrightMapping extends t.TypeOf<typeof DisplayAutoBrightMapping> {}
