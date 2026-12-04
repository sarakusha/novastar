import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16318ExtendProperty,
  ChipSM16318ExtendPropertyEncoded,
} from './ChipSM16318ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16318RGBVExtendPropertyBase: t.Type<
  ChipSM16318RGBVExtendPropertyBase,
  ChipSM16318RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #1987
      SMICNumber: common.UInt8_0,
    }),
    t.partial({
      RedProperty: ChipSM16318ExtendProperty, // #1969
      GreenProperty: ChipSM16318ExtendProperty, // #1971
      BlueProperty: ChipSM16318ExtendProperty, // #1973
      VRedProperty: ChipSM16318ExtendProperty, // #1975
      IsUseNewModule: common.Bool, // #1983
      ChipLibVersion: common.UInt8, // #1985
      IsAdvancedMode: common.Bool, // #1999
      GainStep: common.UInt8, // #2011
      SpecialDataLen: common.Int32, // #2024
      SpecialRegisterAddr: common.UInt32, // #2026
      ScanType: common.UInt8, // #2028
      GrayDepthEn: common.Bool, // #2040
      SubFields: common.UInt8, // #2052
      ShadowEliminationLevelR: common.UInt8, // #2065
      ShadowEliminationLevelG: common.UInt8, // #2077
      ShadowEliminationLevelB: common.UInt8, // #2089
      ShadowEhancedModeEnR: common.Bool, // #2101
      ShadowEhancedModeEnG: common.Bool, // #2113
      ShadowEhancedModeEnB: common.Bool, // #2125
      FirstLineDarkCompensationLevelR: common.UInt8, // #2137
      FirstLineDarkCompensationLevelG: common.UInt8, // #2149
      FirstLineDarkCompensationLevelB: common.UInt8, // #2161
      LowGrayscaleCompensationR: common.UInt8, // #2173
      LowGrayscaleCompensationG: common.UInt8, // #2185
      LowGrayscaleCompensationB: common.UInt8, // #2197
      GrayHomogeneity: common.UInt8, // #2209
      EliminateOpenCrossGradeR: common.UInt8, // #2221
      EliminateOpenCrossGradeG: common.UInt8, // #2233
      EliminateOpenCrossGradeB: common.UInt8, // #2245
      SetBadPointEn: common.Bool, // #2257
      EnergySaving: common.Bool,
    }),
  ],
  'ChipSM16318RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16318RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16318.decompiled.cs:1966
 */
export const ChipSM16318RGBVExtendProperty: t.Type<
  ChipSM16318RGBVExtendProperty,
  ChipSM16318RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16318RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16318RGBVExtendProperty') }),
  ],
  'ChipSM16318RGBVExtendProperty',
);
export interface ChipSM16318RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipSM16318ExtendProperty;
  GreenProperty?: ChipSM16318ExtendProperty;
  BlueProperty?: ChipSM16318ExtendProperty;
  VRedProperty?: ChipSM16318ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  SMICNumber: number;
  GainStep?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  ScanType?: number;
  GrayDepthEn?: boolean;
  SubFields?: number;
  ShadowEliminationLevelR?: number;
  ShadowEliminationLevelG?: number;
  ShadowEliminationLevelB?: number;
  ShadowEhancedModeEnR?: boolean;
  ShadowEhancedModeEnG?: boolean;
  ShadowEhancedModeEnB?: boolean;
  FirstLineDarkCompensationLevelR?: number;
  FirstLineDarkCompensationLevelG?: number;
  FirstLineDarkCompensationLevelB?: number;
  LowGrayscaleCompensationR?: number;
  LowGrayscaleCompensationG?: number;
  LowGrayscaleCompensationB?: number;
  GrayHomogeneity?: number;
  EliminateOpenCrossGradeR?: number;
  EliminateOpenCrossGradeG?: number;
  EliminateOpenCrossGradeB?: number;
  SetBadPointEn?: boolean;
  EnergySaving?: boolean;
}
export interface ChipSM16318RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipSM16318ExtendPropertyEncoded;
  GreenProperty?: ChipSM16318ExtendPropertyEncoded;
  BlueProperty?: ChipSM16318ExtendPropertyEncoded;
  VRedProperty?: ChipSM16318ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  SMICNumber: number;
  GainStep?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  ScanType?: number;
  GrayDepthEn?: boolean;
  SubFields?: number;
  ShadowEliminationLevelR?: number;
  ShadowEliminationLevelG?: number;
  ShadowEliminationLevelB?: number;
  ShadowEhancedModeEnR?: boolean;
  ShadowEhancedModeEnG?: boolean;
  ShadowEhancedModeEnB?: boolean;
  FirstLineDarkCompensationLevelR?: number;
  FirstLineDarkCompensationLevelG?: number;
  FirstLineDarkCompensationLevelB?: number;
  LowGrayscaleCompensationR?: number;
  LowGrayscaleCompensationG?: number;
  LowGrayscaleCompensationB?: number;
  GrayHomogeneity?: number;
  EliminateOpenCrossGradeR?: number;
  EliminateOpenCrossGradeG?: number;
  EliminateOpenCrossGradeB?: number;
  SetBadPointEn?: boolean;
  EnergySaving?: boolean;
}
export interface ChipSM16318RGBVExtendProperty extends ChipSM16318RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16318RGBVExtendProperty';
}
export interface ChipSM16318RGBVExtendPropertyEncoded extends ChipSM16318RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16318RGBVExtendProperty';
}
