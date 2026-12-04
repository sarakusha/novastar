import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipNT27052ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_NT27052.decompiled.cs:3051
 */
export const ChipNT27052ExtendProperty = t.intersection(
  [
    ChipNT27052ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27052ExtendProperty') }),
  ],
  'ChipNT27052ExtendProperty',
);
export interface ChipNT27052ExtendProperty extends t.TypeOf<typeof ChipNT27052ExtendProperty> {}
