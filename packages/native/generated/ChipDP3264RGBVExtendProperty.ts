import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3264ExtendProperty,
  ChipDP3264ExtendPropertyEncoded,
} from './ChipDP3264ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3264RGBVExtendPropertyBase: t.Type<
  ChipDP3264RGBVExtendPropertyBase,
  ChipDP3264RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_13, // #3587
      RefreshNum: common.Int32_32, // #3601
      MaxRefreshNum: common.Int32_64, // #3718
      GammaStepSize: common.UInt8_1, // #3720
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3264ExtendProperty, // #3563
      GreenProperty: ChipDP3264ExtendProperty, // #3565
      BlueProperty: ChipDP3264ExtendProperty, // #3567
      VRedProperty: ChipDP3264ExtendProperty, // #3569
      RefreshNumPerVs: common.UInt8, // #3603
      LineGclkNum: common.UInt8, // #3605
      R: common.UInt8, // #3619
      LowGrayDisplayEnhance: common.Bool, // #3633
      BlackScreenDynamicEnergySaving: common.UInt8, // #3647
      HighGrayDataIndependentRefresh: common.UInt8, // #3661
      EnableToRemoveBadPoints: common.Bool, // #3675
      IsAdvancedMode: common.Bool, // #3689
      IsGammaDllMode: common.Bool, // #3701
      IsUseNewModule: common.Bool, // #3714
      SpecialDataLen: common.Int32, // #3716
      SpecialRegisterAddr: common.UInt32, // #3734
      FourthDataLen: common.Int32, // #3748
      FourthStartIndex: common.Int32, // #3750
      FourthRegisterAddr: common.Int32, // #3752
      ErrRedGain: common.Int32, // #3825
      ErrGreenGain: common.Int32, // #3827
      ErrBlueGain: common.Int32, // #3829
      ErrVRedGain: common.Int32,
    }),
  ],
  'ChipDP3264RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3264RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3264.decompiled.cs:3558
 */
export const ChipDP3264RGBVExtendProperty: t.Type<
  ChipDP3264RGBVExtendProperty,
  ChipDP3264RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3264RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3264RGBVExtendProperty') }),
  ],
  'ChipDP3264RGBVExtendProperty',
);
export interface ChipDP3264RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipDP3264ExtendProperty;
  GreenProperty?: ChipDP3264ExtendProperty;
  BlueProperty?: ChipDP3264ExtendProperty;
  VRedProperty?: ChipDP3264ExtendProperty;
  RefreshNumPerVs?: number;
  RefreshNum: number;
  MaxRefreshNum: number;
  LineGclkNum?: number;
  R?: number;
  LowGrayDisplayEnhance?: boolean;
  BlackScreenDynamicEnergySaving?: number;
  HighGrayDataIndependentRefresh?: number;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GammaStepSize: number;
  GammaMaxRatio: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3264RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipDP3264ExtendPropertyEncoded;
  GreenProperty?: ChipDP3264ExtendPropertyEncoded;
  BlueProperty?: ChipDP3264ExtendPropertyEncoded;
  VRedProperty?: ChipDP3264ExtendPropertyEncoded;
  RefreshNumPerVs?: number;
  RefreshNum: number;
  MaxRefreshNum: number;
  LineGclkNum?: number;
  R?: number;
  LowGrayDisplayEnhance?: boolean;
  BlackScreenDynamicEnergySaving?: number;
  HighGrayDataIndependentRefresh?: number;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GammaStepSize: number;
  GammaMaxRatio: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3264RGBVExtendProperty extends ChipDP3264RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3264RGBVExtendProperty';
}
export interface ChipDP3264RGBVExtendPropertyEncoded extends ChipDP3264RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3264RGBVExtendProperty';
}
