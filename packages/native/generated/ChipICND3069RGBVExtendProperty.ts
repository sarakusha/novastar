import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND3069ExtendProperty,
  ChipICND3069ExtendPropertyEncoded,
} from './ChipICND3069ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND3069RGBVExtendPropertyBase: t.Type<
  ChipICND3069RGBVExtendPropertyBase,
  ChipICND3069RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3069.decompiled.cs:5008
 */
export const ChipICND3069RGBVExtendProperty: t.Type<
  ChipICND3069RGBVExtendProperty,
  ChipICND3069RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND3069RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3069RGBVExtendProperty') }),
  ],
  'ChipICND3069RGBVExtendProperty',
);
export interface ChipICND3069RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND3069ExtendProperty;
  BlueProperty?: ChipICND3069ExtendProperty;
  GreenProperty?: ChipICND3069ExtendProperty;
  VRedProperty?: ChipICND3069ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  SubField?: number;
  ScanType?: ScanTypeEnum;
  SaveSetSubfieldByMySelfToConfigfile?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  DisplayGrayQ?: number;
  GclkNumberEn?: boolean;
  ToCalcBrightEffectWith0x09BitSevenToFour?: number;
  ToCalcBrightEffectWith0x09BitTwoToZero?: number;
  IsAdvancedMode?: boolean;
  BadPointEnhanceMode?: number;
  BadPixelGainR?: number;
  BadPixelGainG?: number;
  BadPixelGainB?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IrefGain?: number;
}
export interface ChipICND3069RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND3069ExtendPropertyEncoded;
  BlueProperty?: ChipICND3069ExtendPropertyEncoded;
  GreenProperty?: ChipICND3069ExtendPropertyEncoded;
  VRedProperty?: ChipICND3069ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  SubField?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  SaveSetSubfieldByMySelfToConfigfile?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  DisplayGrayQ?: number;
  GclkNumberEn?: boolean;
  ToCalcBrightEffectWith0x09BitSevenToFour?: number;
  ToCalcBrightEffectWith0x09BitTwoToZero?: number;
  IsAdvancedMode?: boolean;
  BadPointEnhanceMode?: number;
  BadPixelGainR?: number;
  BadPixelGainG?: number;
  BadPixelGainB?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IrefGain?: number;
}
export interface ChipICND3069RGBVExtendProperty extends ChipICND3069RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND3069RGBVExtendProperty';
}
export interface ChipICND3069RGBVExtendPropertyEncoded extends ChipICND3069RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND3069RGBVExtendProperty';
}
