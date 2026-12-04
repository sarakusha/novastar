import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipC8325ExtendProperty, ChipC8325ExtendPropertyEncoded } from './ChipC8325ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipC8325RGBVExtendPropertyBase: t.Type<
  ChipC8325RGBVExtendPropertyBase,
  ChipC8325RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipC8325ExtendProperty, // #2744
      GreenProperty: ChipC8325ExtendProperty, // #2746
      BlueProperty: ChipC8325ExtendProperty, // #2748
      VRedProperty: ChipC8325ExtendProperty, // #2750
      IsOpenLowGrayOptimize: common.Bool, // #2773
      SubField: common.UInt8, // #2785
      GrayDepth: common.UInt8, // #2803
      GclkSelection: common.UInt8, // #2825
      IsAdvancedMode: common.Bool, // #2837
      IsUseNewModule: common.Bool, // #2849
      SpecialDataLen: common.Int32, // #2922
      FirstDataLen: common.Int32, // #2924
      FirstStartIndex: common.Int32, // #2926
      FirstRegisterAddr: common.Int32, // #2928
      SecondDataLen: common.Int32, // #2930
      SecondStartIndex: common.Int32, // #2932
      SecondRegisterAddr: common.Int32, // #2934
      ThirdDataLen: common.Int32, // #2936
      ThirdDataStartIndex: common.Int32, // #2938
      ThirdRegisterAddr: common.Int32, // #2940
      FourthDataLen: common.Int32, // #2942
      FourthStartIndex: common.Int32, // #2944
      FourthRegisterAddr: common.Int32, // #2946
    }),
  ],
  'ChipC8325RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipC8325RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipC8325.decompiled.cs:2739
 */
export const ChipC8325RGBVExtendProperty: t.Type<
  ChipC8325RGBVExtendProperty,
  ChipC8325RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipC8325RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipC8325RGBVExtendProperty') }),
  ],
  'ChipC8325RGBVExtendProperty',
);
export interface ChipC8325RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipC8325ExtendProperty;
  GreenProperty?: ChipC8325ExtendProperty;
  BlueProperty?: ChipC8325ExtendProperty;
  VRedProperty?: ChipC8325ExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  SubField?: number;
  GrayDepth?: number;
  GclkSelection?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
}
export interface ChipC8325RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipC8325ExtendPropertyEncoded;
  GreenProperty?: ChipC8325ExtendPropertyEncoded;
  BlueProperty?: ChipC8325ExtendPropertyEncoded;
  VRedProperty?: ChipC8325ExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  SubField?: number;
  GrayDepth?: number;
  GclkSelection?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
}
export interface ChipC8325RGBVExtendProperty extends ChipC8325RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipC8325RGBVExtendProperty';
}
export interface ChipC8325RGBVExtendPropertyEncoded extends ChipC8325RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipC8325RGBVExtendProperty';
}
