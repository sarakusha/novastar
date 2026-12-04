import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CabinetCorrectLocationSize}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68576
 */
export const CabinetCorrectLocationSize = t.partial(
  {
    IsValid: common.Bool, // #68587
    StartCol: common.Int32, // #68599
    StartRow: common.Int32, // #68611
    Width: common.Int32, // #68623
    Height: common.Int32, // #68635
  },
  'CabinetCorrectLocationSize',
);
export interface CabinetCorrectLocationSize extends t.TypeOf<typeof CabinetCorrectLocationSize> {}
