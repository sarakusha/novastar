import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SenderDVIRegionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70592
 */
export const SenderDVIRegionInfo = t.intersection(
  [
    t.type({
      Width: common.UInt16_1024, // #70603
      Height: common.UInt16_768,
    }),
    t.partial({
      SenderIndex: common.UInt8, // #70593
      graphicsDviPortIndex: common.UInt8, // #70595
      DVIIndex: common.UInt8, // #70597
      X: common.UInt16, // #70599
      Y: common.UInt16,
    }),
  ],
  'SenderDVIRegionInfo',
);
export interface SenderDVIRegionInfo extends t.TypeOf<typeof SenderDVIRegionInfo> {}
