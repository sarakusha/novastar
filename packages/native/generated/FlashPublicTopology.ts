import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link FlashPublicTopology}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66873
 */
export const FlashPublicTopology = t.partial(
  {
    FlashRows: common.Int32, // #66884
    FlashCols: common.Int32, // #66896
    TopoInfoValidL: common.UInt16, // #66908
    TopoInfoValidH: common.UInt16, // #66920
    BusNum: common.UInt16, // #66932
  },
  'FlashPublicTopology',
);
export interface FlashPublicTopology extends t.TypeOf<typeof FlashPublicTopology> {}
