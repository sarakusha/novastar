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
      RedProperty: ChipC8325ExtendProperty, // #2666
      GreenProperty: ChipC8325ExtendProperty, // #2668
      BlueProperty: ChipC8325ExtendProperty, // #2670
      VRedProperty: ChipC8325ExtendProperty, // #2672
      SubField: common.UInt8, // #2695
      GrayDepth: common.UInt8, // #2713
      GclkSelection: common.UInt8, // #2735
      IsAdvancedMode: common.Bool, // #2747
      IsUseNewModule: common.Bool, // #2759
      SpecialDataLen: common.Int32, // #2832
      FirstDataLen: common.Int32, // #2834
      FirstStartIndex: common.Int32, // #2836
      FirstRegisterAddr: common.Int32, // #2838
      SecondDataLen: common.Int32, // #2840
      SecondStartIndex: common.Int32, // #2842
      SecondRegisterAddr: common.Int32, // #2844
      ThirdDataLen: common.Int32, // #2846
      ThirdDataStartIndex: common.Int32, // #2848
      ThirdRegisterAddr: common.Int32, // #2850
      FourthDataLen: common.Int32, // #2852
      FourthStartIndex: common.Int32, // #2854
      FourthRegisterAddr: common.Int32, // #2856
    }),
  ],
  'ChipC8325RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipC8325RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipC8325.decompiled.cs:2659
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
