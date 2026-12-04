import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link FlashPublicTopology}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:69264
 */
export const FlashPublicTopology = t.partial(
  {
    FlashRows: common.Int32, // #69275
    FlashCols: common.Int32, // #69287
    TopoInfoValidL: common.UInt16, // #69299
    TopoInfoValidH: common.UInt16, // #69311
    BusNum: common.UInt16, // #69323
  },
  'FlashPublicTopology',
);
export interface FlashPublicTopology extends t.TypeOf<typeof FlashPublicTopology> {}
