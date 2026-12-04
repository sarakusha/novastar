import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipNT27052ExtendPropertyBase: t.Type<
  ChipNT27052ExtendPropertyBase,
  ChipNT27052ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_34, // #3054
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3056
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3058
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3062
      ChipLibVersion: common.UInt8, // #3064
      SavePowerA: common.Bool, // #3066
      OpenRodeBlack: common.Bool, // #3078
      AUTO_RUN_EN: common.Bool, // #3090
      OpenCircuitCheckEnable: common.Bool, // #3102
      SleepMode: common.Bool, // #3114
      SoftRest: common.Bool, // #3126
      SavePowerB: common.Bool, // #3138
      LowGrayOptiomize1: common.UInt8, // #3150
      CloseTime: common.UInt8, // #3162
      PointKnee: common.UInt8, // #3174
      LowGrayOptiomize2: common.UInt8, // #3186
      LowGrayColour1: common.UInt8, // #3198
      LowGrayColour2: common.UInt8, // #3210
      VOC: common.UInt8, // #3222
      PhaEliTime: common.UInt8, // #3234
      BeforeTime: common.UInt8, // #3246
      BeforeVolt: common.UInt8, // #3258
      LowGrayOptim3: common.UInt8, // #3270
      VanishLevel2: common.UInt8, // #3282
      VanishLevel1: common.UInt8, // #3294
      LowGrayOptim1: common.UInt8, // #3306
      LowGrayOptim2: common.UInt8, // #3318
      HighGrayOptim1: common.UInt8, // #3330
      HighGrayOptim2: common.UInt8, // #3342
      CurrentGain: common.UInt16, // #3354
      CurrentGain2: common.UInt16, // #3356
      CurrentGain1: common.UInt8, // #3369
      PRE_CHARGE: common.UInt8, // #3381
      PRE_Ghost: common.UInt8,
    }),
  ],
  'ChipNT27052ExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27052ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_NT27052.decompiled.cs:3053
 */
export const ChipNT27052ExtendProperty: t.Type<
  ChipNT27052ExtendProperty,
  ChipNT27052ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipNT27052ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27052ExtendProperty') }),
  ],
  'ChipNT27052ExtendProperty',
);
export interface ChipNT27052ExtendPropertyBase extends ChipBaseExtendPropey {
  REGLENTH: number;
  RegValue: number[];
  REMOVEBADPOINTSREGLENGTH: number;
  RemoveBadPointsRegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SavePowerA?: boolean;
  OpenRodeBlack?: boolean;
  AUTO_RUN_EN?: boolean;
  OpenCircuitCheckEnable?: boolean;
  SleepMode?: boolean;
  SoftRest?: boolean;
  SavePowerB?: boolean;
  LowGrayOptiomize1?: number;
  CloseTime?: number;
  PointKnee?: number;
  LowGrayOptiomize2?: number;
  LowGrayColour1?: number;
  LowGrayColour2?: number;
  VOC?: number;
  PhaEliTime?: number;
  BeforeTime?: number;
  BeforeVolt?: number;
  LowGrayOptim3?: number;
  VanishLevel2?: number;
  VanishLevel1?: number;
  LowGrayOptim1?: number;
  LowGrayOptim2?: number;
  HighGrayOptim1?: number;
  HighGrayOptim2?: number;
  CurrentGain?: number;
  CurrentGain2?: number;
  CurrentGain1?: number;
  PRE_CHARGE?: number;
  PRE_Ghost?: number;
}
export type ChipNT27052ExtendPropertyBaseEncoded = ChipNT27052ExtendPropertyBase;
export interface ChipNT27052ExtendProperty extends ChipNT27052ExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27052ExtendProperty';
}
export type ChipNT27052ExtendPropertyEncoded = ChipNT27052ExtendProperty;
