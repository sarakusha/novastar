import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2150SExtendProperty,
  ChipICND2150SExtendPropertyEncoded,
} from './ChipICND2150SExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2150SRGBVExtendPropertyBase: t.Type<
  ChipICND2150SRGBVExtendPropertyBase,
  ChipICND2150SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2150SExtendProperty, // #2550
      GreenProperty: ChipICND2150SExtendProperty, // #2552
      BlueProperty: ChipICND2150SExtendProperty, // #2554
      VRedProperty: ChipICND2150SExtendProperty, // #2556
      IsUseNewModule: common.Bool, // #2564
      PartNumRef: common.UInt8, // #2583
      IsAdvancedMode: common.Bool, // #2605
      IsRemoveBad: common.Bool, // #2621
      IsRemoveBadEnhancedMode: common.Bool, // #2639
      EnhancedModeGrade: common.UInt8, // #2655
      FirstDataLen: common.Int32, // #2667
      FirstStartIndex: common.Int32, // #2669
      FirstRegisterAddr: common.Int32, // #2671
      SecondDataLen: common.Int32, // #2673
      SecondStartIndex: common.Int32, // #2675
      SecondRegisterAddr: common.Int32, // #2677
      ThirdDataLen: common.Int32, // #2679
      ThirdDataStartIndex: common.Int32, // #2681
      ThirdRegisterAddr: common.Int32, // #2683
      FourthDataLen: common.Int32, // #2685
      FourthStartIndex: common.Int32, // #2687
      FourthRegisterAddr: common.Int32, // #2689
    }),
  ],
  'ChipICND2150SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2150SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2150S.decompiled.cs:2547
 */
export const ChipICND2150SRGBVExtendProperty: t.Type<
  ChipICND2150SRGBVExtendProperty,
  ChipICND2150SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2150SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2150SRGBVExtendProperty') }),
  ],
  'ChipICND2150SRGBVExtendProperty',
);
export interface ChipICND2150SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2150SExtendProperty;
  GreenProperty?: ChipICND2150SExtendProperty;
  BlueProperty?: ChipICND2150SExtendProperty;
  VRedProperty?: ChipICND2150SExtendProperty;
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
export interface ChipICND2150SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2150SExtendPropertyEncoded;
  GreenProperty?: ChipICND2150SExtendPropertyEncoded;
  BlueProperty?: ChipICND2150SExtendPropertyEncoded;
  VRedProperty?: ChipICND2150SExtendPropertyEncoded;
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
export interface ChipICND2150SRGBVExtendProperty extends ChipICND2150SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2150SRGBVExtendProperty';
}
export interface ChipICND2150SRGBVExtendPropertyEncoded extends ChipICND2150SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2150SRGBVExtendProperty';
}
