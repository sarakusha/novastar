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
      REG_LENGTH: common.Int32_7, // #2002
      SMICNumber: common.UInt8_0,
    }),
    t.partial({
      RedProperty: ChipSM16318ExtendProperty, // #1984
      GreenProperty: ChipSM16318ExtendProperty, // #1986
      BlueProperty: ChipSM16318ExtendProperty, // #1988
      VRedProperty: ChipSM16318ExtendProperty, // #1990
      IsUseNewModule: common.Bool, // #1998
      ChipLibVersion: common.UInt8, // #2000
      IsAdvancedMode: common.Bool, // #2014
      GainStep: common.UInt8, // #2026
      SpecialDataLen: common.Int32, // #2039
      SpecialRegisterAddr: common.UInt32, // #2041
      ScanType: common.UInt8, // #2043
      GrayDepthEn: common.Bool, // #2055
      SubFields: common.UInt8, // #2067
      ShadowEliminationLevelR: common.UInt8, // #2080
      ShadowEliminationLevelG: common.UInt8, // #2092
      ShadowEliminationLevelB: common.UInt8, // #2104
      ShadowEhancedModeEnR: common.Bool, // #2116
      ShadowEhancedModeEnG: common.Bool, // #2128
      ShadowEhancedModeEnB: common.Bool, // #2140
      FirstLineDarkCompensationLevelR: common.UInt8, // #2152
      FirstLineDarkCompensationLevelG: common.UInt8, // #2164
      FirstLineDarkCompensationLevelB: common.UInt8, // #2176
      LowGrayscaleCompensationR: common.UInt8, // #2188
      LowGrayscaleCompensationG: common.UInt8, // #2200
      LowGrayscaleCompensationB: common.UInt8, // #2212
      GrayHomogeneity: common.UInt8, // #2224
      EliminateOpenCrossGradeR: common.UInt8, // #2236
      EliminateOpenCrossGradeG: common.UInt8, // #2248
      EliminateOpenCrossGradeB: common.UInt8, // #2260
      SetBadPointEn: common.Bool, // #2272
      EnergySaving: common.Bool,
    }),
  ],
  'ChipSM16318RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16318RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16318.decompiled.cs:1979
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
