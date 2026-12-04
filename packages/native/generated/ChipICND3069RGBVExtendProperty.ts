import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND3069ExtendProperty,
  ChipICND3069ExtendPropertyEncoded,
} from './ChipICND3069ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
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
      RedProperty: ChipICND3069ExtendProperty, // #5229
      BlueProperty: ChipICND3069ExtendProperty, // #5231
      GreenProperty: ChipICND3069ExtendProperty, // #5233
      VRedProperty: ChipICND3069ExtendProperty, // #5235
      IsUseNewModule: common.Bool, // #5237
      ChipLibVersion: common.UInt8, // #5239
      PointDetectParameter, // #5241
      RefNumPerVs: common.UInt16, // #5243
      SubField: common.UInt16, // #5258
      ScanType, // #5272
      SaveSetSubfieldByMySelfToConfigfile: common.Bool, // #5291
      GclkFreqP: common.UInt8, // #5303
      GclkFreqM: common.UInt8, // #5318
      DisplayGrayQ: common.UInt8, // #5333
      GclkNumberEn: common.Bool, // #5347
      ToCalcBrightEffectWith0x09BitSevenToFour: common.UInt8, // #5359
      ToCalcBrightEffectWith0x09BitTwoToZero: common.UInt8, // #5361
      IsAdvancedMode: common.Bool, // #5363
      BadPointEnhanceMode: common.UInt8, // #5375
      BadPixelGainR: common.UInt16, // #5387
      BadPixelGainG: common.UInt16, // #5399
      BadPixelGainB: common.UInt16, // #5411
      SpecialDataLen: common.Int32, // #5423
      SpecialRegisterAddr: common.UInt32, // #5425
      IrefGain: common.Int32, // #5479
    }),
  ],
  'ChipICND3069RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3069RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3069.decompiled.cs:5224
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
  PointDetectParameter?: PointDetectParameter;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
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
