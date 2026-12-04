import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SenderPortRegionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70633
 */
export const SenderPortRegionInfo = t.intersection(
  [
    t.type({
      Width: common.UInt16_400, // #70642
      Height: common.UInt16_400, // #70644
      LoadScanBoardCount: common.UInt16_1024,
    }),
    t.partial({
      SenderIndex: common.UInt8, // #70634
      PortIndex: common.UInt8, // #70636
      X: common.UInt16, // #70638
      Y: common.UInt16, // #70646
      DVIIndex: common.UInt8,
    }),
  ],
  'SenderPortRegionInfo',
);
export interface SenderPortRegionInfo extends t.TypeOf<typeof SenderPortRegionInfo> {}
