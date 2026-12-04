import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipNT27052ExtendPropertyBase: t.Type<
  ChipNT27052ExtendPropertyBase,
  ChipNT27052ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_34, // #3137
      RegValue: common.XMLArray(common.UInt16, 'ushort'), // #3139
      REMOVEBADPOINTSREGLENGTH: common.Int32_6, // #3141
      RemoveBadPointsRegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #3145
      ChipLibVersion: common.UInt8, // #3147
      SavePowerA: common.Bool, // #3149
      OpenRodeBlack: common.Bool, // #3161
      AUTO_RUN_EN: common.Bool, // #3173
      OpenCircuitCheckEnable: common.Bool, // #3185
      SleepMode: common.Bool, // #3197
      SoftRest: common.Bool, // #3209
      SavePowerB: common.Bool, // #3221
      LowGrayOptiomize1: common.UInt8, // #3233
      CloseTime: common.UInt8, // #3245
      PointKnee: common.UInt8, // #3257
      LowGrayOptiomize2: common.UInt8, // #3269
      LowGrayColour1: common.UInt8, // #3281
      LowGrayColour2: common.UInt8, // #3293
      VOC: common.UInt8, // #3305
      PhaEliTime: common.UInt8, // #3317
      BeforeTime: common.UInt8, // #3329
      BeforeVolt: common.UInt8, // #3341
      LowGrayOptim3: common.UInt8, // #3353
      VanishLevel2: common.UInt8, // #3365
      VanishLevel1: common.UInt8, // #3377
      LowGrayOptim1: common.UInt8, // #3389
      LowGrayOptim2: common.UInt8, // #3401
      HighGrayOptim1: common.UInt8, // #3413
      HighGrayOptim2: common.UInt8, // #3425
      CurrentGain: common.UInt16, // #3437
      CurrentGain2: common.UInt16, // #3439
      CurrentGain1: common.UInt8, // #3452
      PRE_CHARGE: common.UInt8, // #3464
      PRE_Ghost: common.UInt8,
    }),
  ],
  'ChipNT27052ExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27052ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_NT27052.decompiled.cs:3136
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
export interface ChipNT27052ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipNT27052ExtendProperty extends ChipNT27052ExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27052ExtendProperty';
}
export interface ChipNT27052ExtendPropertyEncoded extends ChipNT27052ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipNT27052ExtendProperty';
}
