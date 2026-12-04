import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2153PExtendProperty,
  ChipICND2153PExtendPropertyEncoded,
} from './ChipICND2153PExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2153PRGBVExtendPropertyBase: t.Type<
  ChipICND2153PRGBVExtendPropertyBase,
  ChipICND2153PRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2153PExtendProperty, // #2556
      GreenProperty: ChipICND2153PExtendProperty, // #2558
      BlueProperty: ChipICND2153PExtendProperty, // #2560
      VRedProperty: ChipICND2153PExtendProperty, // #2562
      IsUseNewModule: common.Bool, // #2570
      PartNumRef: common.UInt8, // #2589
      IsAdvancedMode: common.Bool, // #2611
      IsRemoveBad: common.Bool, // #2627
      IsRemoveBadEnhancedMode: common.Bool, // #2645
      EnhancedModeGrade: common.UInt8, // #2661
      FirstDataLen: common.Int32, // #2673
      FirstStartIndex: common.Int32, // #2675
      FirstRegisterAddr: common.Int32, // #2677
      SecondDataLen: common.Int32, // #2679
      SecondStartIndex: common.Int32, // #2681
      SecondRegisterAddr: common.Int32, // #2683
      ThirdDataLen: common.Int32, // #2685
      ThirdDataStartIndex: common.Int32, // #2687
      ThirdRegisterAddr: common.Int32, // #2689
      FourthDataLen: common.Int32, // #2691
      FourthStartIndex: common.Int32, // #2693
      FourthRegisterAddr: common.Int32, // #2695
    }),
  ],
  'ChipICND2153PRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2153PRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2153P.decompiled.cs:2553
 */
export const ChipICND2153PRGBVExtendProperty: t.Type<
  ChipICND2153PRGBVExtendProperty,
  ChipICND2153PRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2153PRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2153PRGBVExtendProperty') }),
  ],
  'ChipICND2153PRGBVExtendProperty',
);
export interface ChipICND2153PRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2153PExtendProperty;
  GreenProperty?: ChipICND2153PExtendProperty;
  BlueProperty?: ChipICND2153PExtendProperty;
  VRedProperty?: ChipICND2153PExtendProperty;
  IsUseNewModule?: boolean;
  PartNumRef?: number;
  IsAdvancedMode?: boolean;
  IsRemoveBad?: boolean;
  IsRemoveBadEnhancedMode?: boolean;
  EnhancedModeGrade?: number;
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
export interface ChipICND2153PRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2153PExtendPropertyEncoded;
  GreenProperty?: ChipICND2153PExtendPropertyEncoded;
  BlueProperty?: ChipICND2153PExtendPropertyEncoded;
  VRedProperty?: ChipICND2153PExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  PartNumRef?: number;
  IsAdvancedMode?: boolean;
  IsRemoveBad?: boolean;
  IsRemoveBadEnhancedMode?: boolean;
  EnhancedModeGrade?: number;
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
export interface ChipICND2153PRGBVExtendProperty extends ChipICND2153PRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2153PRGBVExtendProperty';
}
export interface ChipICND2153PRGBVExtendPropertyEncoded extends ChipICND2153PRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2153PRGBVExtendProperty';
}
