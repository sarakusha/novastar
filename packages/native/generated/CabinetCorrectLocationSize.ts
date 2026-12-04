import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CabinetCorrectLocationSize}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:71020
 */
export const CabinetCorrectLocationSize = t.partial(
  {
    IsValid: common.Bool, // #71031
    StartCol: common.Int32, // #71043
    StartRow: common.Int32, // #71055
    Width: common.Int32, // #71067
    Height: common.Int32, // #71079
  },
  'CabinetCorrectLocationSize',
);
export interface CabinetCorrectLocationSize extends t.TypeOf<typeof CabinetCorrectLocationSize> {}
