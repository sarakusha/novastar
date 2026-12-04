import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5756ExtendProperty,
  ChipMBI5756ExtendPropertyEncoded,
} from './ChipMBI5756ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5756RGBVExtendPropertyBase: t.Type<
  ChipMBI5756RGBVExtendPropertyBase,
  ChipMBI5756RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipMBI5756ExtendProperty, // #459
      GreenProperty: ChipMBI5756ExtendProperty, // #461
      BlueProperty: ChipMBI5756ExtendProperty, // #463
      VRedProperty: ChipMBI5756ExtendProperty, // #465
      IsUseNewModule: common.Bool, // #467
      ChipLibVersion: common.UInt8, // #469
      Scantype: common.Int32, // #471
      IsAdvancedMode: common.Bool, // #491
      G: common.Int32, // #503
      CoefficientM: common.Int32, // #517
      ExtraGclkCount: common.Int32, // #532
      ShadowEliminationTime: common.Int32, // #546
      GradientTransTime: common.Int32, // #560
      NWaitSwitchSyncTime: common.Int32, // #574
      NaddScr: common.Int32, // #586
      RefreshAdaptive: common.Int32, // #598
      NTimesRefreshFun: common.Int32, // #623
      RefFrameDataMode: common.UInt8, // #637
      DoubleRefresh: common.Int32, // #654
      GrayScaleEnhanceMode: common.Bool, // #668
      GrayDepthReg: common.UInt8, // #682
      AdvanceFunction: common.Bool, // #700
      DLLRange: common.Bool, // #714
      DclkRange: common.Bool, // #728
      EnableCrosshatchElimination: common.Bool, // #742
      AdvancedDynamicPowerSaving: common.Bool, // #756
      DynamicPowerSaving: common.Bool, // #770
      SpecialDataLen: common.Int32, // #784
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5756RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5756RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5756.decompiled.cs:454
 */
export const ChipMBI5756RGBVExtendProperty: t.Type<
  ChipMBI5756RGBVExtendProperty,
  ChipMBI5756RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5756RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5756RGBVExtendProperty') }),
  ],
  'ChipMBI5756RGBVExtendProperty',
);
export interface ChipMBI5756RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5756ExtendProperty;
  GreenProperty?: ChipMBI5756ExtendProperty;
  BlueProperty?: ChipMBI5756ExtendProperty;
  VRedProperty?: ChipMBI5756ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  Scantype?: number;
  IsAdvancedMode?: boolean;
  G?: number;
  CoefficientM?: number;
  ExtraGclkCount?: number;
  ShadowEliminationTime?: number;
  GradientTransTime?: number;
  NWaitSwitchSyncTime?: number;
  NaddScr?: number;
  RefreshAdaptive?: number;
  NTimesRefreshFun?: number;
  RefFrameDataMode?: number;
  DoubleRefresh?: number;
  GrayScaleEnhanceMode?: boolean;
  GrayDepthReg?: number;
  AdvanceFunction?: boolean;
  DLLRange?: boolean;
  DclkRange?: boolean;
  EnableCrosshatchElimination?: boolean;
  AdvancedDynamicPowerSaving?: boolean;
  DynamicPowerSaving?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5756RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5756ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5756ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5756ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5756ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  Scantype?: number;
  IsAdvancedMode?: boolean;
  G?: number;
  CoefficientM?: number;
  ExtraGclkCount?: number;
  ShadowEliminationTime?: number;
  GradientTransTime?: number;
  NWaitSwitchSyncTime?: number;
  NaddScr?: number;
  RefreshAdaptive?: number;
  NTimesRefreshFun?: number;
  RefFrameDataMode?: number;
  DoubleRefresh?: number;
  GrayScaleEnhanceMode?: boolean;
  GrayDepthReg?: number;
  AdvanceFunction?: boolean;
  DLLRange?: boolean;
  DclkRange?: boolean;
  EnableCrosshatchElimination?: boolean;
  AdvancedDynamicPowerSaving?: boolean;
  DynamicPowerSaving?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5756RGBVExtendProperty extends ChipMBI5756RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5756RGBVExtendProperty';
}
export interface ChipMBI5756RGBVExtendPropertyEncoded extends ChipMBI5756RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5756RGBVExtendProperty';
}
