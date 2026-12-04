import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCX5720ExtendProperty,
  ChipCX5720ExtendPropertyEncoded,
} from './ChipCX5720ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCX5720RGBVExtendPropertyBase: t.Type<
  ChipCX5720RGBVExtendPropertyBase,
  ChipCX5720RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_3,
    }),
    t.partial({
      RedProperty: ChipCX5720ExtendProperty, // #1721
      GreenProperty: ChipCX5720ExtendProperty, // #1723
      BlueProperty: ChipCX5720ExtendProperty, // #1725
      VRedProperty: ChipCX5720ExtendProperty, // #1727
      ChannelEnergySaveSettingModel: common.Bool, // #1729
      SuperSaveSettingModel: common.Bool, // #1743
      IsUseNewModule: common.Bool, // #1757
      ChipLibVersion: common.UInt8, // #1759
      ScanCount: common.UInt8, // #1761
      GrayScaleEnhancementEn: common.Bool, // #1775
      SpwmGrayMode: common.Bool, // #1789
      GCLK_MultiFrequent: common.Bool, // #1803
      DoubleMultiRefresh: common.Bool, // #1817
      IsAdvancedMode: common.Bool, // #1831
      TestGain: common.UInt8, // #1843
      SpecialDataLen: common.Int32, // #1855
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipCX5720RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCX5720RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCX5720.decompiled.cs:1716
 */
export const ChipCX5720RGBVExtendProperty: t.Type<
  ChipCX5720RGBVExtendProperty,
  ChipCX5720RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCX5720RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCX5720RGBVExtendProperty') }),
  ],
  'ChipCX5720RGBVExtendProperty',
);
export interface ChipCX5720RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipCX5720ExtendProperty;
  GreenProperty?: ChipCX5720ExtendProperty;
  BlueProperty?: ChipCX5720ExtendProperty;
  VRedProperty?: ChipCX5720ExtendProperty;
  ChannelEnergySaveSettingModel?: boolean;
  SuperSaveSettingModel?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanCount?: number;
  GrayScaleEnhancementEn?: boolean;
  SpwmGrayMode?: boolean;
  GCLK_MultiFrequent?: boolean;
  DoubleMultiRefresh?: boolean;
  IsAdvancedMode?: boolean;
  TestGain?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCX5720RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipCX5720ExtendPropertyEncoded;
  GreenProperty?: ChipCX5720ExtendPropertyEncoded;
  BlueProperty?: ChipCX5720ExtendPropertyEncoded;
  VRedProperty?: ChipCX5720ExtendPropertyEncoded;
  ChannelEnergySaveSettingModel?: boolean;
  SuperSaveSettingModel?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanCount?: number;
  GrayScaleEnhancementEn?: boolean;
  SpwmGrayMode?: boolean;
  GCLK_MultiFrequent?: boolean;
  DoubleMultiRefresh?: boolean;
  IsAdvancedMode?: boolean;
  TestGain?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCX5720RGBVExtendProperty extends ChipCX5720RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCX5720RGBVExtendProperty';
}
export interface ChipCX5720RGBVExtendPropertyEncoded extends ChipCX5720RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCX5720RGBVExtendProperty';
}
