import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16027ExtendPropertyBase: t.Type<
  ChipSM16027ExtendPropertyBase,
  ChipSM16027ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #62735
      RVanishingStrength: common.UInt8, // #62748
      GVanishingStrength: common.UInt8, // #62761
      BVanishingStrength: common.UInt8, // #62774
      RLowAshPitsImprove: common.UInt8, // #62787
      GLowAshPitsImprove: common.UInt8, // #62800
      BLowAshPitsImprove: common.UInt8, // #62813
      RLowAshImprovement: common.UInt8, // #62826
      GLowAshImprovement: common.UInt8, // #62839
      BLowAshImprovement: common.UInt8, // #62852
      RedRegValueConfigFirst: common.UInt16, // #62865
      GreenRegValueConfigFirst: common.UInt16, // #62878
      BlueRegValueConfigFirst: common.UInt16, // #62891
      VRedRegValueConfigFirst: common.UInt16, // #62904
    }),
  ],
  'ChipSM16027ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16027ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62706
 */
export const ChipSM16027ExtendProperty: t.Type<
  ChipSM16027ExtendProperty,
  ChipSM16027ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16027ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16027ExtendProperty') }),
  ],
  'ChipSM16027ExtendProperty',
);
export interface ChipSM16027ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RVanishingStrength?: number;
  GVanishingStrength?: number;
  BVanishingStrength?: number;
  RLowAshPitsImprove?: number;
  GLowAshPitsImprove?: number;
  BLowAshPitsImprove?: number;
  RLowAshImprovement?: number;
  GLowAshImprovement?: number;
  BLowAshImprovement?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSM16027ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RVanishingStrength?: number;
  GVanishingStrength?: number;
  BVanishingStrength?: number;
  RLowAshPitsImprove?: number;
  GLowAshPitsImprove?: number;
  BLowAshPitsImprove?: number;
  RLowAshImprovement?: number;
  GLowAshImprovement?: number;
  BLowAshImprovement?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSM16027ExtendProperty extends ChipSM16027ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16027ExtendProperty';
}
export interface ChipSM16027ExtendPropertyEncoded extends ChipSM16027ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16027ExtendProperty';
}
