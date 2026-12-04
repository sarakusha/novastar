import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipLYD2200ExtendProperty,
  ChipLYD2200ExtendPropertyEncoded,
} from './ChipLYD2200ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipLYD2200RGBVExtendPropertyBase: t.Type<
  ChipLYD2200RGBVExtendPropertyBase,
  ChipLYD2200RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.withDefault(common.Int32, 17), // #1098
      REMOVE_BAD_POINT_REG_LENGTH: common.Int32_7,
    }),
    t.partial({
      RedProperty: ChipLYD2200ExtendProperty, // #1104
      GreenProperty: ChipLYD2200ExtendProperty, // #1106
      BlueProperty: ChipLYD2200ExtendProperty, // #1108
      VRedProperty: ChipLYD2200ExtendProperty, // #1110
      LineGCLKNum: common.UInt8, // #1112
      RefNumPerVs: common.UInt8, // #1124
      PllLoopDiv: common.UInt8, // #1136
      PllPreDiv: common.UInt8, // #1149
      PllPostDiv: common.UInt8, // #1162
      RegSecondBitTwentyThreeToSixteen: common.UInt8, // #1179
      RegThirdBitThirtyOneToTwentyFour: common.UInt8, // #1191
      RegSixBitTwentyEightToTwentyFour: common.UInt8, // #1203
      ScanType, // #1215
      IsAdvancedMode: common.Bool, // #1241
      PWMWidthModulationAdjustmentR: common.UInt8, // #1253
      PWMWidthModulationAdjustmentG: common.UInt8, // #1265
      PWMWidthModulationAdjustmentB: common.UInt8, // #1277
      GrayscaleandWhiteBalanceAdjustmentR: common.UInt8, // #1289
      GrayscaleandWhiteBalanceAdjustmentG: common.UInt8, // #1301
      GrayscaleandWhiteBalanceAdjustmentB: common.UInt8, // #1313
      HighLowGrayscaleCouplingandCrossPanelColorDifferenceR: common.UInt8, // #1325
      HighLowGrayscaleCouplingandCrossPanelColorDifferenceG: common.UInt8, // #1337
      HighLowGrayscaleCouplingandCrossPanelColorDifferenceB: common.UInt8, // #1349
      LowGrayscaleMoiréOptimization: common.UInt8, // #1361
      EnableToRemoveBadPoints: common.Bool, // #1373
      GainR: common.UInt16, // #1385
      GainG: common.UInt16, // #1397
      GainB: common.UInt16, // #1409
      SpecialDataLen: common.Int32, // #1492
      SpecialRegisterAddr: common.UInt32, // #1494
      IsUseNewModule: common.Bool, // #1496
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipLYD2200RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipLYD2200RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLYD2200.decompiled.cs:1097
 */
export const ChipLYD2200RGBVExtendProperty: t.Type<
  ChipLYD2200RGBVExtendProperty,
  ChipLYD2200RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLYD2200RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLYD2200RGBVExtendProperty') }),
  ],
  'ChipLYD2200RGBVExtendProperty',
);
export interface ChipLYD2200RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  REMOVE_BAD_POINT_REG_LENGTH: number;
  RedProperty?: ChipLYD2200ExtendProperty;
  GreenProperty?: ChipLYD2200ExtendProperty;
  BlueProperty?: ChipLYD2200ExtendProperty;
  VRedProperty?: ChipLYD2200ExtendProperty;
  LineGCLKNum?: number;
  RefNumPerVs?: number;
  PllLoopDiv?: number;
  PllPreDiv?: number;
  PllPostDiv?: number;
  RegSecondBitTwentyThreeToSixteen?: number;
  RegThirdBitThirtyOneToTwentyFour?: number;
  RegSixBitTwentyEightToTwentyFour?: number;
  ScanType?: ScanTypeEnum;
  IsAdvancedMode?: boolean;
  PWMWidthModulationAdjustmentR?: number;
  PWMWidthModulationAdjustmentG?: number;
  PWMWidthModulationAdjustmentB?: number;
  GrayscaleandWhiteBalanceAdjustmentR?: number;
  GrayscaleandWhiteBalanceAdjustmentG?: number;
  GrayscaleandWhiteBalanceAdjustmentB?: number;
  HighLowGrayscaleCouplingandCrossPanelColorDifferenceR?: number;
  HighLowGrayscaleCouplingandCrossPanelColorDifferenceG?: number;
  HighLowGrayscaleCouplingandCrossPanelColorDifferenceB?: number;
  LowGrayscaleMoiréOptimization?: number;
  EnableToRemoveBadPoints?: boolean;
  GainR?: number;
  GainG?: number;
  GainB?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipLYD2200RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  REMOVE_BAD_POINT_REG_LENGTH: number;
  RedProperty?: ChipLYD2200ExtendPropertyEncoded;
  GreenProperty?: ChipLYD2200ExtendPropertyEncoded;
  BlueProperty?: ChipLYD2200ExtendPropertyEncoded;
  VRedProperty?: ChipLYD2200ExtendPropertyEncoded;
  LineGCLKNum?: number;
  RefNumPerVs?: number;
  PllLoopDiv?: number;
  PllPreDiv?: number;
  PllPostDiv?: number;
  RegSecondBitTwentyThreeToSixteen?: number;
  RegThirdBitThirtyOneToTwentyFour?: number;
  RegSixBitTwentyEightToTwentyFour?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  IsAdvancedMode?: boolean;
  PWMWidthModulationAdjustmentR?: number;
  PWMWidthModulationAdjustmentG?: number;
  PWMWidthModulationAdjustmentB?: number;
  GrayscaleandWhiteBalanceAdjustmentR?: number;
  GrayscaleandWhiteBalanceAdjustmentG?: number;
  GrayscaleandWhiteBalanceAdjustmentB?: number;
  HighLowGrayscaleCouplingandCrossPanelColorDifferenceR?: number;
  HighLowGrayscaleCouplingandCrossPanelColorDifferenceG?: number;
  HighLowGrayscaleCouplingandCrossPanelColorDifferenceB?: number;
  LowGrayscaleMoiréOptimization?: number;
  EnableToRemoveBadPoints?: boolean;
  GainR?: number;
  GainG?: number;
  GainB?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipLYD2200RGBVExtendProperty extends ChipLYD2200RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipLYD2200RGBVExtendProperty';
}
export interface ChipLYD2200RGBVExtendPropertyEncoded extends ChipLYD2200RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLYD2200RGBVExtendProperty';
}
