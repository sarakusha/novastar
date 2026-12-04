import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SpecialFrameRateInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70369
 */
export const SpecialFrameRateInfo = t.partial(
  {
    StartRefNumPerVs: common.Int32, // #70378
    EndRefNumPerVs: common.Int32, // #70391
    StartSubFields: common.Int32, // #70404
    EndSubFields: common.Int32, // #70417
  },
  'SpecialFrameRateInfo',
);
export interface SpecialFrameRateInfo extends t.TypeOf<typeof SpecialFrameRateInfo> {}
