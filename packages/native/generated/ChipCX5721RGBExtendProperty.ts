import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCX5721ExtendProperty,
  ChipCX5721ExtendPropertyEncoded,
} from './ChipCX5721ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCX5721RGBExtendPropertyBase: t.Type<
  ChipCX5721RGBExtendPropertyBase,
  ChipCX5721RGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_5,
    }),
    t.partial({
      RedProperty: ChipCX5721ExtendProperty, // #283
      GreenProperty: ChipCX5721ExtendProperty, // #285
      BlueProperty: ChipCX5721ExtendProperty, // #287
      VRedProperty: ChipCX5721ExtendProperty, // #289
      IsUseNewModule: common.Bool, // #295
      ChipLibVersion: common.UInt8, // #297
      GrayScaleEnhancementEn: common.Bool, // #299
      PartNumRef: common.UInt8, // #313
      ScanCount: common.UInt8, // #329
      GrayCutting64Sections: common.UInt8, // #343
      GradientOptimizationSwitchEn: common.Bool, // #357
      LowGrayHighRef: common.UInt8, // #371
      OpenOrShortMode: common.Bool, // #385
      ShortGrade: common.UInt8, // #399
      OpenGrade: common.UInt8, // #413
      EnableShortMode: common.Bool, // #427
      EnableOpenMode: common.Bool, // #441
      IsAdvancedMode: common.Bool, // #455
      SpecialDataLen: common.Int32, // #467
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipCX5721RGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipCX5721RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCX5721.decompiled.cs:278
 */
export const ChipCX5721RGBExtendProperty: t.Type<
  ChipCX5721RGBExtendProperty,
  ChipCX5721RGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCX5721RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCX5721RGBExtendProperty') }),
  ],
  'ChipCX5721RGBExtendProperty',
);
export interface ChipCX5721RGBExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipCX5721ExtendProperty;
  GreenProperty?: ChipCX5721ExtendProperty;
  BlueProperty?: ChipCX5721ExtendProperty;
  VRedProperty?: ChipCX5721ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GrayScaleEnhancementEn?: boolean;
  PartNumRef?: number;
  ScanCount?: number;
  GrayCutting64Sections?: number;
  GradientOptimizationSwitchEn?: boolean;
  LowGrayHighRef?: number;
  OpenOrShortMode?: boolean;
  ShortGrade?: number;
  OpenGrade?: number;
  EnableShortMode?: boolean;
  EnableOpenMode?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCX5721RGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipCX5721ExtendPropertyEncoded;
  GreenProperty?: ChipCX5721ExtendPropertyEncoded;
  BlueProperty?: ChipCX5721ExtendPropertyEncoded;
  VRedProperty?: ChipCX5721ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GrayScaleEnhancementEn?: boolean;
  PartNumRef?: number;
  ScanCount?: number;
  GrayCutting64Sections?: number;
  GradientOptimizationSwitchEn?: boolean;
  LowGrayHighRef?: number;
  OpenOrShortMode?: boolean;
  ShortGrade?: number;
  OpenGrade?: number;
  EnableShortMode?: boolean;
  EnableOpenMode?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCX5721RGBExtendProperty extends ChipCX5721RGBExtendPropertyBase {
  '@_xsi:type'?: 'ChipCX5721RGBExtendProperty';
}
export interface ChipCX5721RGBExtendPropertyEncoded extends ChipCX5721RGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCX5721RGBExtendProperty';
}
