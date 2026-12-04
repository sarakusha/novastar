import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2168ExtendProperty,
  ChipICND2168ExtendPropertyEncoded,
} from './ChipICND2168ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2168RGBVExtendPropertyBase: t.Type<
  ChipICND2168RGBVExtendPropertyBase,
  ChipICND2168RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48, // #825
      RegBadPointLength: common.Int32_7,
    }),
    t.partial({
      RedProperty: ChipICND2168ExtendProperty, // #808
      BlueProperty: ChipICND2168ExtendProperty, // #810
      GreenProperty: ChipICND2168ExtendProperty, // #812
      VRedProperty: ChipICND2168ExtendProperty, // #827
      IsUseNewModule: common.Bool, // #831
      ChipLibVersion: common.UInt8, // #833
      GclkNum: common.UInt16, // #835
      RefNumPerVs: common.UInt16, // #850
      ScanType, // #865
      LowGrayUniformity: common.UInt8, // #884
      RemoveBadPointsEnabled: common.Bool, // #898
      RemoveBadPointsMode: common.UInt8, // #912
      CurrentVerifiCationMode: common.Bool, // #924
      GridentOptimization: common.Bool, // #939
      GclkFreqP: common.UInt8, // #954
      GclkFreqM: common.UInt8, // #969
      GclkFreqN: common.UInt8, // #984
      IsAdvancedMode: common.Bool, // #999
      GclkNumberEn: common.Bool, // #1011
      FractionalFrequencyProEn: common.Bool, // #1027
      SpecialDataLen: common.Int32, // #1039
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND2168RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2168RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2168.decompiled.cs:805
 */
export const ChipICND2168RGBVExtendProperty: t.Type<
  ChipICND2168RGBVExtendProperty,
  ChipICND2168RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2168RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2168RGBVExtendProperty') }),
  ],
  'ChipICND2168RGBVExtendProperty',
);
export interface ChipICND2168RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2168ExtendProperty;
  BlueProperty?: ChipICND2168ExtendProperty;
  GreenProperty?: ChipICND2168ExtendProperty;
  VRedProperty?: ChipICND2168ExtendProperty;
  REG_LENGTH: number;
  RegBadPointLength: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GclkNum?: number;
  RefNumPerVs?: number;
  ScanType?: ScanTypeEnum;
  LowGrayUniformity?: number;
  RemoveBadPointsEnabled?: boolean;
  RemoveBadPointsMode?: number;
  CurrentVerifiCationMode?: boolean;
  GridentOptimization?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2168RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2168ExtendPropertyEncoded;
  BlueProperty?: ChipICND2168ExtendPropertyEncoded;
  GreenProperty?: ChipICND2168ExtendPropertyEncoded;
  VRedProperty?: ChipICND2168ExtendPropertyEncoded;
  REG_LENGTH: number;
  RegBadPointLength: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GclkNum?: number;
  RefNumPerVs?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  LowGrayUniformity?: number;
  RemoveBadPointsEnabled?: boolean;
  RemoveBadPointsMode?: number;
  CurrentVerifiCationMode?: boolean;
  GridentOptimization?: boolean;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2168RGBVExtendProperty extends ChipICND2168RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2168RGBVExtendProperty';
}
export interface ChipICND2168RGBVExtendPropertyEncoded extends ChipICND2168RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2168RGBVExtendProperty';
}
