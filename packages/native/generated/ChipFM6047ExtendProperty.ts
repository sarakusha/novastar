import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipFM6047ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2916
      ChipLibVersion: common.UInt8, // #2918
      FirstRegValue: common.UInt16, // #2920
      SecondRegValue: common.UInt16, // #2922
      ThirdRegValue: common.UInt16, // #2924
      FourthRegValue: common.UInt16, // #2926
      OEWidth: common.UInt8, // #2928
      OEDelay: common.UInt8, // #2941
      Inflexion: common.UInt8, // #2953
      HiddenMode: common.UInt8, // #2965
      CurrentGain: common.UInt16, // #2977
      ShadowEliminationLevel: common.UInt8, // #2989
      OpenTestEnable: common.Bool, // #3001
      ErrCurrentGain: common.UInt16, // #3013
    }),
  ],
  'ChipFM6047ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6047ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6047.decompiled.cs:2913
 */
export const ChipFM6047ExtendProperty = t.intersection(
  [
    ChipFM6047ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6047ExtendProperty') }),
  ],
  'ChipFM6047ExtendProperty',
);
export interface ChipFM6047ExtendProperty extends t.TypeOf<typeof ChipFM6047ExtendProperty> {}
