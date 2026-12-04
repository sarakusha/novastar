import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link IrregularPointInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:38026
 */
export const IrregularPointInfo = t.intersection(
  [
    t.type({
      CopyDG: common.withDefault(common.Int32, -1),
    }),
    t.partial({
      Scan: common.Int32, // #38027
      Pos: common.Int32, // #38029
      DG: common.Int32, // #38033
      PointX: common.Int32, // #38035
      PointY: common.Int32,
    }),
  ],
  'IrregularPointInfo',
);
export interface IrregularPointInfo extends t.TypeOf<typeof IrregularPointInfo> {}
