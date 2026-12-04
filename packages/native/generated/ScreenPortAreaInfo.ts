import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ScreenPortAreaInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70835
 */
export const ScreenPortAreaInfo = t.intersection(
  [
    t.type({
      DviIndex: common.UInt8_1,
    }),
    t.partial({
      SenderIndex: common.UInt8, // #70840
      PortIndex: common.UInt8, // #70842
      LoadMinX: common.Int32, // #70844
      LoadMinY: common.Int32, // #70846
      LoadMaxX: common.Int32, // #70848
      LoadMaxY: common.Int32, // #70850
      DeviationX: common.Int32, // #70852
      DeviationY: common.Int32,
    }),
  ],
  'ScreenPortAreaInfo',
);
export interface ScreenPortAreaInfo extends t.TypeOf<typeof ScreenPortAreaInfo> {}
