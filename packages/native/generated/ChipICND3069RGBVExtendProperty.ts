import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND3069ExtendProperty } from './ChipICND3069ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND3069RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND3069ExtendProperty, // #5013
      BlueProperty: ChipICND3069ExtendProperty, // #5015
      GreenProperty: ChipICND3069ExtendProperty, // #5017
      VRedProperty: ChipICND3069ExtendProperty, // #5019
      IsUseNewModule: common.Bool, // #5021
      ChipLibVersion: common.UInt8, // #5023
      RefNumPerVs: common.UInt16, // #5025
      SubField: common.UInt16, // #5040
      ScanType, // #5054
      SaveSetSubfieldByMySelfToConfigfile: common.Bool, // #5073
      GclkFreqP: common.UInt8, // #5085
      GclkFreqM: common.UInt8, // #5100
      DisplayGrayQ: common.UInt8, // #5115
      GclkNumberEn: common.Bool, // #5129
      ToCalcBrightEffectWith0x09BitSevenToFour: common.UInt8, // #5141
      ToCalcBrightEffectWith0x09BitTwoToZero: common.UInt8, // #5155
      IsAdvancedMode: common.Bool, // #5169
      BadPointEnhanceMode: common.UInt8, // #5181
      BadPixelGainR: common.UInt16, // #5193
      BadPixelGainG: common.UInt16, // #5205
      BadPixelGainB: common.UInt16, // #5217
      SpecialDataLen: common.Int32, // #5229
      SpecialRegisterAddr: common.UInt32, // #5231
      IrefGain: common.Int32, // #5285
    }),
  ],
  'ChipICND3069RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3069RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3069.decompiled.cs:5006
 */
export const ChipICND3069RGBVExtendProperty = t.intersection(
  [
    ChipICND3069RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3069RGBVExtendProperty') }),
  ],
  'ChipICND3069RGBVExtendProperty',
);
export interface ChipICND3069RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND3069RGBVExtendProperty
> {
  RedProperty?: ChipICND3069ExtendProperty;
  BlueProperty?: ChipICND3069ExtendProperty;
  GreenProperty?: ChipICND3069ExtendProperty;
  VRedProperty?: ChipICND3069ExtendProperty;
  ScanType?: ScanTypeEnum;
}
