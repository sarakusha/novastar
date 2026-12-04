import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipC8325ExtendProperty } from './ChipC8325ExtendProperty'; // import
export const ChipC8325RGBVExtendPropertyBase = t.intersection(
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
export const ChipC8325RGBVExtendProperty = t.intersection(
  [
    ChipC8325RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipC8325RGBVExtendProperty') }),
  ],
  'ChipC8325RGBVExtendProperty',
);
export interface ChipC8325RGBVExtendProperty extends t.TypeOf<typeof ChipC8325RGBVExtendProperty> {
  RedProperty?: ChipC8325ExtendProperty;
  GreenProperty?: ChipC8325ExtendProperty;
  BlueProperty?: ChipC8325ExtendProperty;
  VRedProperty?: ChipC8325ExtendProperty;
}
