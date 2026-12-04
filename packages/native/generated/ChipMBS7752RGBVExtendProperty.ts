import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBS7752ExtendProperty,
  ChipMBS7752ExtendPropertyEncoded,
} from './ChipMBS7752ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBS7752RGBVExtendPropertyBase: t.Type<
  ChipMBS7752RGBVExtendPropertyBase,
  ChipMBS7752RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_18, // #301
      REGREMOVEBADPOINTSLENGTH: common.Int32_5, // #472
      GainMappingScale: common.Int32_0,
    }),
    t.partial({
      SpecialRegisterAddr: common.UInt32, // #307
      SpecialDataLen: common.Int32, // #309
      RedProperty: ChipMBS7752ExtendProperty, // #311
      GreenProperty: ChipMBS7752ExtendProperty, // #313
      BlueProperty: ChipMBS7752ExtendProperty, // #315
      VRedProperty: ChipMBS7752ExtendProperty, // #317
      IsUseNewModule: common.Bool, // #319
      ChipLibVersion: common.UInt8, // #321
      DIV: common.UInt8, // #337
      M: common.UInt8, // #349
      SubField: common.UInt8, // #361
      GrayDepth: common.UInt8, // #373
      IsGrayEnhncedMode: common.Bool, // #385
      GradualTransitionOptimizationTimeTNum: common.Int32, // #398
      ShadowEliminationTimeTNum: common.UInt16, // #410
      Dclk1: common.Bool, // #422
      Dclk2: common.UInt16, // #435
      DclkM: common.Bool, // #447
      IsAdvancedMode: common.Bool, // #460
      OpenCircuitCheckEnable: common.Bool,
    }),
  ],
  'ChipMBS7752RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBS7752RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBS7752.decompiled.cs:300
 */
export const ChipMBS7752RGBVExtendProperty: t.Type<
  ChipMBS7752RGBVExtendProperty,
  ChipMBS7752RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBS7752RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBS7752RGBVExtendProperty') }),
  ],
  'ChipMBS7752RGBVExtendProperty',
);
export interface ChipMBS7752RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  SpecialDataLen?: number;
  RedProperty?: ChipMBS7752ExtendProperty;
  GreenProperty?: ChipMBS7752ExtendProperty;
  BlueProperty?: ChipMBS7752ExtendProperty;
  VRedProperty?: ChipMBS7752ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  DIV?: number;
  M?: number;
  SubField?: number;
  GrayDepth?: number;
  IsGrayEnhncedMode?: boolean;
  GradualTransitionOptimizationTimeTNum?: number;
  ShadowEliminationTimeTNum?: number;
  Dclk1?: boolean;
  Dclk2?: number;
  DclkM?: boolean;
  IsAdvancedMode?: boolean;
  OpenCircuitCheckEnable?: boolean;
  GainMappingScale: number;
}
export interface ChipMBS7752RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  SpecialDataLen?: number;
  RedProperty?: ChipMBS7752ExtendPropertyEncoded;
  GreenProperty?: ChipMBS7752ExtendPropertyEncoded;
  BlueProperty?: ChipMBS7752ExtendPropertyEncoded;
  VRedProperty?: ChipMBS7752ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  DIV?: number;
  M?: number;
  SubField?: number;
  GrayDepth?: number;
  IsGrayEnhncedMode?: boolean;
  GradualTransitionOptimizationTimeTNum?: number;
  ShadowEliminationTimeTNum?: number;
  Dclk1?: boolean;
  Dclk2?: number;
  DclkM?: boolean;
  IsAdvancedMode?: boolean;
  OpenCircuitCheckEnable?: boolean;
  GainMappingScale: number;
}
export interface ChipMBS7752RGBVExtendProperty extends ChipMBS7752RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBS7752RGBVExtendProperty';
}
export interface ChipMBS7752RGBVExtendPropertyEncoded extends ChipMBS7752RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBS7752RGBVExtendProperty';
}
