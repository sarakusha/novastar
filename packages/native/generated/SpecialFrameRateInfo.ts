import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SpecialFrameRateInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67964
 */
export const SpecialFrameRateInfo = t.partial(
  {
    StartRefNumPerVs: common.Int32, // #67973
    EndRefNumPerVs: common.Int32, // #67986
    StartSubFields: common.Int32, // #67999
    EndSubFields: common.Int32, // #68012
  },
  'SpecialFrameRateInfo',
);
export interface SpecialFrameRateInfo extends t.TypeOf<typeof SpecialFrameRateInfo> {}
