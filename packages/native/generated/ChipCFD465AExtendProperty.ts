import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCFD465AExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      ChipLibVersion: common.UInt8, // #126
      FirstRegValue: common.UInt16, // #128
      SecondRegValue: common.UInt16, // #130
      ThirdRegValue: common.UInt16, // #132
      FourthRegValue: common.UInt16, // #134
      FifthRegValue: common.UInt16, // #136
      LowAshImport: common.UInt8, // #138
      ScanNumSetting: common.UInt8, // #150
      CurrentGain: common.UInt8, // #162
      LineBlankStrength: common.UInt8, // #174
      LineBlankStrengthModel: common.Bool, // #186
      CouplingStrengthAdjust: common.UInt8, // #202
      OpenTestPointAdjust: common.UInt8, // #214
      CouplingOptimizationEn: common.Bool, // #226
      CouplingOptimizationEnModel: common.UInt8, // #242
      CouplingRangeAdjust: common.UInt8, // #254
      PerDriverEnable: common.Bool, // #266
      SetGrayLevel: common.UInt8, // #282
      OpenProtectEnable: common.Bool, // #294
      ScanMode: common.UInt8, // #310
      DoubleEnableds: common.Bool, // #322
      OpenSpeed: common.UInt8, // #338
      CurrentGear: common.UInt8, // #350
      LowGrayCompsentionStrength: common.UInt8, // #362
      OpenDynamicTestEnable: common.Bool, // #374
      AwakeSetting: common.UInt8, // #390
      KneePointSetting: common.UInt8, // #402
      GCLKInsideDouble: common.Bool, // #414
      DynaEneagry: common.Bool, // #430
      LineBlankTimer: common.UInt8, // #446
      ChoiceRgb: common.UInt8, // #458
      KeepPlaceI: common.UInt8, // #470
      DriverModel: common.UInt8, // #482
      DriverModelTimer: common.UInt8, // #494
      OpenSave: common.UInt8, // #506
      KeepPlaceII: common.UInt8, // #518
      LowAshplay: common.UInt8, // #530
      DynaClock: common.Bool, // #542
      ChoiceRgbAB: common.UInt8, // #558
      LowAshPaySetting: common.UInt8, // #570
      Delay: common.UInt8, // #582
      SRAMSetting: common.UInt8, // #594
      PrintDataSetting: common.UInt8, // #606
      KeepPlaceIV: common.UInt8, // #618
    }),
  ],
  'ChipCFD465AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD465AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD456A.decompiled.cs:111
 */
export const ChipCFD465AExtendProperty = t.intersection(
  [
    ChipCFD465AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD465AExtendProperty') }),
  ],
  'ChipCFD465AExtendProperty',
);
export interface ChipCFD465AExtendProperty extends t.TypeOf<typeof ChipCFD465AExtendProperty> {}
