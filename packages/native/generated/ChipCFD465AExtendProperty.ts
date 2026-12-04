import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD465AExtendPropertyBase: t.Type<
  ChipCFD465AExtendPropertyBase,
  ChipCFD465AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD456A.decompiled.cs:113
 */
export const ChipCFD465AExtendProperty: t.Type<
  ChipCFD465AExtendProperty,
  ChipCFD465AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD465AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD465AExtendProperty') }),
  ],
  'ChipCFD465AExtendProperty',
);
export interface ChipCFD465AExtendPropertyBase extends ChipBaseExtendPropey {
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  LowAshImport?: number;
  ScanNumSetting?: number;
  CurrentGain?: number;
  LineBlankStrength?: number;
  LineBlankStrengthModel?: boolean;
  CouplingStrengthAdjust?: number;
  OpenTestPointAdjust?: number;
  CouplingOptimizationEn?: boolean;
  CouplingOptimizationEnModel?: number;
  CouplingRangeAdjust?: number;
  PerDriverEnable?: boolean;
  SetGrayLevel?: number;
  OpenProtectEnable?: boolean;
  ScanMode?: number;
  DoubleEnableds?: boolean;
  OpenSpeed?: number;
  CurrentGear?: number;
  LowGrayCompsentionStrength?: number;
  OpenDynamicTestEnable?: boolean;
  AwakeSetting?: number;
  KneePointSetting?: number;
  GCLKInsideDouble?: boolean;
  DynaEneagry?: boolean;
  LineBlankTimer?: number;
  ChoiceRgb?: number;
  KeepPlaceI?: number;
  DriverModel?: number;
  DriverModelTimer?: number;
  OpenSave?: number;
  KeepPlaceII?: number;
  LowAshplay?: number;
  DynaClock?: boolean;
  ChoiceRgbAB?: number;
  LowAshPaySetting?: number;
  Delay?: number;
  SRAMSetting?: number;
  PrintDataSetting?: number;
  KeepPlaceIV?: number;
}
export interface ChipCFD465AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ChipLibVersion?: number;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  FifthRegValue?: number;
  LowAshImport?: number;
  ScanNumSetting?: number;
  CurrentGain?: number;
  LineBlankStrength?: number;
  LineBlankStrengthModel?: boolean;
  CouplingStrengthAdjust?: number;
  OpenTestPointAdjust?: number;
  CouplingOptimizationEn?: boolean;
  CouplingOptimizationEnModel?: number;
  CouplingRangeAdjust?: number;
  PerDriverEnable?: boolean;
  SetGrayLevel?: number;
  OpenProtectEnable?: boolean;
  ScanMode?: number;
  DoubleEnableds?: boolean;
  OpenSpeed?: number;
  CurrentGear?: number;
  LowGrayCompsentionStrength?: number;
  OpenDynamicTestEnable?: boolean;
  AwakeSetting?: number;
  KneePointSetting?: number;
  GCLKInsideDouble?: boolean;
  DynaEneagry?: boolean;
  LineBlankTimer?: number;
  ChoiceRgb?: number;
  KeepPlaceI?: number;
  DriverModel?: number;
  DriverModelTimer?: number;
  OpenSave?: number;
  KeepPlaceII?: number;
  LowAshplay?: number;
  DynaClock?: boolean;
  ChoiceRgbAB?: number;
  LowAshPaySetting?: number;
  Delay?: number;
  SRAMSetting?: number;
  PrintDataSetting?: number;
  KeepPlaceIV?: number;
}
export interface ChipCFD465AExtendProperty extends ChipCFD465AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD465AExtendProperty';
}
export interface ChipCFD465AExtendPropertyEncoded extends ChipCFD465AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD465AExtendProperty';
}
