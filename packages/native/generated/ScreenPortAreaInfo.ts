import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ScreenPortAreaInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:73394
 */
export const ScreenPortAreaInfo = t.intersection(
  [
    t.type({
      DviIndex: common.UInt8_1,
    }),
    t.partial({
      SenderIndex: common.UInt8, // #73397
      PortIndex: common.UInt8, // #73399
      LoadMinX: common.Int32, // #73401
      LoadMinY: common.Int32, // #73403
      LoadMaxX: common.Int32, // #73405
      LoadMaxY: common.Int32, // #73407
      DeviationX: common.Int32, // #73409
      DeviationY: common.Int32,
    }),
  ],
  'ScreenPortAreaInfo',
);
export interface ScreenPortAreaInfo extends t.TypeOf<typeof ScreenPortAreaInfo> {}
