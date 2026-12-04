import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SenderDVIRegionInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68144
 */
export const SenderDVIRegionInfo = t.intersection(
  [
    t.type({
      Width: common.UInt16_1024, // #68155
      Height: common.UInt16_768,
    }),
    t.partial({
      SenderIndex: common.UInt8, // #68145
      graphicsDviPortIndex: common.UInt8, // #68147
      DVIIndex: common.UInt8, // #68149
      X: common.UInt16, // #68151
      Y: common.UInt16,
    }),
  ],
  'SenderDVIRegionInfo',
);
export interface SenderDVIRegionInfo extends t.TypeOf<typeof SenderDVIRegionInfo> {}
