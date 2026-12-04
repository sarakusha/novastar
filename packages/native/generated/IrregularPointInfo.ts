import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link IrregularPointInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:40260
 */
export const IrregularPointInfo = t.intersection(
  [
    t.type({
      CopyDG: common.withDefault(common.Int32, -1),
    }),
    t.partial({
      Scan: common.Int32, // #40261
      Pos: common.Int32, // #40263
      DG: common.Int32, // #40267
      PointX: common.Int32, // #40269
      PointY: common.Int32,
    }),
  ],
  'IrregularPointInfo',
);
export interface IrregularPointInfo extends t.TypeOf<typeof IrregularPointInfo> {}
