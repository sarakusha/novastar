import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5977ExtendPropertyBase: t.Type<
  ChipRT5977ExtendPropertyBase,
  ChipRT5977ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      OpenTime: common.UInt8, // #53
      AdditionalDisplayTime: common.UInt8, // #65
      BlackScreenPowerSaving: common.Bool, // #77
      DynamicPowerSavingLevel: common.UInt8, // #89
      DynamicPowerSavingTime: common.UInt8, // #101
      CompensationGrade: common.UInt8, // #113
      OpenCircuitDetectionCurrent: common.UInt8, // #125
      OpenCircuitDetectionLevel: common.UInt8, // #137
      PerformsOpenCircuitDetection: common.Bool, // #149
      LEDBadSpotDetectionModeBetweenOpenAndShortCircuit: common.Bool, // #161
      CurrentHalved: common.Bool, // #173
      TurningVoltage: common.UInt8, // #185
      CurrentSegmentation: common.UInt8, // #197
      UnitSettingOne: common.UInt8, // #209
      UnitSettingTwo: common.UInt8, // #221
      UnitSettingThree: common.UInt8, // #233
      UnitSettingFour: common.UInt8, // #245
      UnitSettingFive: common.UInt8, // #257
      UnitSettingSix: common.UInt8, // #269
      UnitSettingSeven: common.UInt8, // #281
      EnergySavingShadowEliminationLevel: common.UInt8, // #293
      ShadowEliminationTime: common.UInt8, // #305
      ShadowEhancedModeEn: common.Bool, // #317
      HighlightingAndShadingOfFirstLine: common.Bool, // #329
      ShadowEhancedMode: common.UInt8, // #341
      ShadowTimeOpen: common.Bool, // #353
      GeneralDIntensityOfAblation: common.UInt8, // #365
      GeneralDLevelOfAblation: common.UInt8, // #377
      GeneralLIntensityOfAblation: common.UInt8, // #389
      GeneralLLevelOfAblation: common.UInt8, // #401
      FirstLineLightOrDark_D_Intensity: common.UInt8, // #413
      FirstLineLightOrDark_D_Level: common.UInt8, // #425
      FirstLineLightOrDark_L_Intensity: common.UInt8, // #437
      FirstLineLightOrDark_L_Level: common.UInt8, // #449
      Predecoupled_D_Intensity: common.UInt8, // #461
      Predecoupled_D_Level: common.UInt8, // #473
      Predecoupled_L_Intensity: common.UInt8, // #485
      Predecoupled_L_Level: common.UInt8, // #497
      ZeroD_Intensity: common.UInt8, // #509
      ZeroD_Level: common.UInt8, // #521
      OneD_Intensity: common.UInt8, // #533
      OneD_Level: common.UInt8, // #545
      TwoD_Intensity: common.UInt8, // #557
      TwoD_Level: common.UInt8, // #569
      ThreeD_Intensity: common.UInt8, // #581
      ThreeD_Level: common.UInt8, // #593
      FourD_Intensity: common.UInt8, // #605
      FourD_Level: common.UInt8, // #617
      FiveD_Intensity: common.UInt8, // #629
      FiveD_Level: common.UInt8, // #641
      SixD_Intensity: common.UInt8, // #653
      SixD_Level: common.UInt8, // #665
      SevenD_Intensity: common.UInt8, // #677
      SevenD_Level: common.UInt8, // #689
      EightD_Intensity: common.UInt8, // #701
      EightD_Level: common.UInt8, // #713
      NineD_Intensity: common.UInt8, // #725
      NineD_Level: common.UInt8, // #737
      TenD_Intensity: common.UInt8, // #749
      TenD_Level: common.UInt8, // #761
      ElevenD_Intensity: common.UInt8, // #773
      ElevenD_Level: common.UInt8, // #785
      TwelveD_Intensity: common.UInt8, // #797
      TwelveD_Level: common.UInt8, // #809
      ThirteenD_Intensity: common.UInt8, // #821
      ThirteenD_Level: common.UInt8, // #833
      FourteenD_Intensity: common.UInt8, // #845
      FourteenD_Level: common.UInt8, // #857
      FifteenD_Intensity: common.UInt8, // #869
      FifteenD_Level: common.UInt8, // #881
      OneL_Intensity: common.UInt8, // #893
      OneL_Level: common.UInt8, // #905
      TwoL_Intensity: common.UInt8, // #917
      TwoL_Level: common.UInt8, // #929
      ThreeL_Intensity: common.UInt8, // #941
      ThreeL_Level: common.UInt8, // #953
      FourL_Intensity: common.UInt8, // #965
      FourL_Level: common.UInt8, // #977
      FiveL_Intensity: common.UInt8, // #989
      FiveL_Level: common.UInt8, // #1001
      SixL_Intensity: common.UInt8, // #1013
      SixL_Level: common.UInt8, // #1025
      SevenL_Intensity: common.UInt8, // #1037
      SevenL_Level: common.UInt8, // #1049
      EightL_Intensity: common.UInt8, // #1061
      EightL_Level: common.UInt8, // #1073
      NineL_Intensity: common.UInt8, // #1085
      NineL_Level: common.UInt8, // #1097
      TenL_Intensity: common.UInt8, // #1109
      TenL_Level: common.UInt8, // #1121
      ElevenL_Intensity: common.UInt8, // #1133
      ElevenL_Level: common.UInt8, // #1145
      TwelveL_Intensity: common.UInt8, // #1157
      TwelveL_Level: common.UInt8, // #1169
      ThirteenL_Intensity: common.UInt8, // #1181
      ThirteenL_Level: common.UInt8, // #1193
      FourteenL_Intensity: common.UInt8, // #1205
      FourteenL_Level: common.UInt8, // #1217
      FifteenL_Intensity: common.UInt8, // #1229
      FifteenL_Level: common.UInt8, // #1241
      SixteenL_Intensity: common.UInt8, // #1253
      SixteenL_Level: common.UInt8, // #1265
      ZeroDL_T: common.UInt8, // #1277
      OneDL_T: common.UInt8, // #1289
      TwoDL_T: common.UInt8, // #1301
      ThreeDL_T: common.UInt8, // #1313
      FourDL_T: common.UInt8, // #1325
      FiveDL_T: common.UInt8, // #1337
      SixDL_T: common.UInt8, // #1349
      SevenDL_T: common.UInt8, // #1361
      EightDL_T: common.UInt8, // #1373
      NineDL_T: common.UInt8, // #1385
      TenDL_T: common.UInt8, // #1397
      ElevenDL_T: common.UInt8, // #1409
      TwelveDL_T: common.UInt8, // #1421
      ThirteenDL_T: common.UInt8, // #1433
      FourteenDL_T: common.UInt8, // #1445
      FifteenDL_T: common.UInt8, // #1457
      SixteenDL_T: common.UInt8, // #1469
      D_Intensity: common.UInt8, // #1481
      D_Level: common.UInt8, // #1493
      LowAshSetpoint: common.UInt16, // #1505
      LowGreyBiasAdjustment: common.UInt8, // #1517
      HighAshSetpoint: common.UInt8, // #1529
      HighGreyBiasAdjustment: common.UInt8, // #1541
      MiddleGreyBiasAdjustment: common.UInt8, // #1553
      HighBrushUnit: common.UInt8, // #1565
      GreyingHighBrush: common.UInt8, // #1577
      OffColourAdjustment: common.UInt8, // #1589
      HighBrushCompensationForDusting: common.UInt8, // #1601
      AdvancedMode: common.Bool, // #1613
      HighBrushUnitSettingOne: common.UInt8, // #1625
      HighBrushUnitSettingTwo: common.UInt8, // #1637
      HighBrushUnitSettingThree: common.UInt8, // #1649
      HighBrushUnitSettingFour: common.UInt8, // #1661
      HighBrushUnitSettingFive: common.UInt8, // #1673
      HighBrushUnitSettingSix: common.UInt8, // #1685
      HighBrushUnitSettingSeven: common.UInt8, // #1697
      CurrentGainR: common.UInt8, // #1709
      CurrentGainG: common.UInt8, // #1721
      CurrentGainB: common.UInt8,
    }),
  ],
  'ChipRT5977ExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5977ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5977.decompiled.cs:48
 */
export const ChipRT5977ExtendProperty: t.Type<
  ChipRT5977ExtendProperty,
  ChipRT5977ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5977ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5977ExtendProperty') }),
  ],
  'ChipRT5977ExtendProperty',
);
export interface ChipRT5977ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  OpenTime?: number;
  AdditionalDisplayTime?: number;
  BlackScreenPowerSaving?: boolean;
  DynamicPowerSavingLevel?: number;
  DynamicPowerSavingTime?: number;
  CompensationGrade?: number;
  OpenCircuitDetectionCurrent?: number;
  OpenCircuitDetectionLevel?: number;
  PerformsOpenCircuitDetection?: boolean;
  LEDBadSpotDetectionModeBetweenOpenAndShortCircuit?: boolean;
  CurrentHalved?: boolean;
  TurningVoltage?: number;
  CurrentSegmentation?: number;
  UnitSettingOne?: number;
  UnitSettingTwo?: number;
  UnitSettingThree?: number;
  UnitSettingFour?: number;
  UnitSettingFive?: number;
  UnitSettingSix?: number;
  UnitSettingSeven?: number;
  EnergySavingShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEhancedModeEn?: boolean;
  HighlightingAndShadingOfFirstLine?: boolean;
  ShadowEhancedMode?: number;
  ShadowTimeOpen?: boolean;
  GeneralDIntensityOfAblation?: number;
  GeneralDLevelOfAblation?: number;
  GeneralLIntensityOfAblation?: number;
  GeneralLLevelOfAblation?: number;
  FirstLineLightOrDark_D_Intensity?: number;
  FirstLineLightOrDark_D_Level?: number;
  FirstLineLightOrDark_L_Intensity?: number;
  FirstLineLightOrDark_L_Level?: number;
  Predecoupled_D_Intensity?: number;
  Predecoupled_D_Level?: number;
  Predecoupled_L_Intensity?: number;
  Predecoupled_L_Level?: number;
  ZeroD_Intensity?: number;
  ZeroD_Level?: number;
  OneD_Intensity?: number;
  OneD_Level?: number;
  TwoD_Intensity?: number;
  TwoD_Level?: number;
  ThreeD_Intensity?: number;
  ThreeD_Level?: number;
  FourD_Intensity?: number;
  FourD_Level?: number;
  FiveD_Intensity?: number;
  FiveD_Level?: number;
  SixD_Intensity?: number;
  SixD_Level?: number;
  SevenD_Intensity?: number;
  SevenD_Level?: number;
  EightD_Intensity?: number;
  EightD_Level?: number;
  NineD_Intensity?: number;
  NineD_Level?: number;
  TenD_Intensity?: number;
  TenD_Level?: number;
  ElevenD_Intensity?: number;
  ElevenD_Level?: number;
  TwelveD_Intensity?: number;
  TwelveD_Level?: number;
  ThirteenD_Intensity?: number;
  ThirteenD_Level?: number;
  FourteenD_Intensity?: number;
  FourteenD_Level?: number;
  FifteenD_Intensity?: number;
  FifteenD_Level?: number;
  OneL_Intensity?: number;
  OneL_Level?: number;
  TwoL_Intensity?: number;
  TwoL_Level?: number;
  ThreeL_Intensity?: number;
  ThreeL_Level?: number;
  FourL_Intensity?: number;
  FourL_Level?: number;
  FiveL_Intensity?: number;
  FiveL_Level?: number;
  SixL_Intensity?: number;
  SixL_Level?: number;
  SevenL_Intensity?: number;
  SevenL_Level?: number;
  EightL_Intensity?: number;
  EightL_Level?: number;
  NineL_Intensity?: number;
  NineL_Level?: number;
  TenL_Intensity?: number;
  TenL_Level?: number;
  ElevenL_Intensity?: number;
  ElevenL_Level?: number;
  TwelveL_Intensity?: number;
  TwelveL_Level?: number;
  ThirteenL_Intensity?: number;
  ThirteenL_Level?: number;
  FourteenL_Intensity?: number;
  FourteenL_Level?: number;
  FifteenL_Intensity?: number;
  FifteenL_Level?: number;
  SixteenL_Intensity?: number;
  SixteenL_Level?: number;
  ZeroDL_T?: number;
  OneDL_T?: number;
  TwoDL_T?: number;
  ThreeDL_T?: number;
  FourDL_T?: number;
  FiveDL_T?: number;
  SixDL_T?: number;
  SevenDL_T?: number;
  EightDL_T?: number;
  NineDL_T?: number;
  TenDL_T?: number;
  ElevenDL_T?: number;
  TwelveDL_T?: number;
  ThirteenDL_T?: number;
  FourteenDL_T?: number;
  FifteenDL_T?: number;
  SixteenDL_T?: number;
  D_Intensity?: number;
  D_Level?: number;
  LowAshSetpoint?: number;
  LowGreyBiasAdjustment?: number;
  HighAshSetpoint?: number;
  HighGreyBiasAdjustment?: number;
  MiddleGreyBiasAdjustment?: number;
  HighBrushUnit?: number;
  GreyingHighBrush?: number;
  OffColourAdjustment?: number;
  HighBrushCompensationForDusting?: number;
  AdvancedMode?: boolean;
  HighBrushUnitSettingOne?: number;
  HighBrushUnitSettingTwo?: number;
  HighBrushUnitSettingThree?: number;
  HighBrushUnitSettingFour?: number;
  HighBrushUnitSettingFive?: number;
  HighBrushUnitSettingSix?: number;
  HighBrushUnitSettingSeven?: number;
  CurrentGainR?: number;
  CurrentGainG?: number;
  CurrentGainB?: number;
}
export interface ChipRT5977ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  OpenTime?: number;
  AdditionalDisplayTime?: number;
  BlackScreenPowerSaving?: boolean;
  DynamicPowerSavingLevel?: number;
  DynamicPowerSavingTime?: number;
  CompensationGrade?: number;
  OpenCircuitDetectionCurrent?: number;
  OpenCircuitDetectionLevel?: number;
  PerformsOpenCircuitDetection?: boolean;
  LEDBadSpotDetectionModeBetweenOpenAndShortCircuit?: boolean;
  CurrentHalved?: boolean;
  TurningVoltage?: number;
  CurrentSegmentation?: number;
  UnitSettingOne?: number;
  UnitSettingTwo?: number;
  UnitSettingThree?: number;
  UnitSettingFour?: number;
  UnitSettingFive?: number;
  UnitSettingSix?: number;
  UnitSettingSeven?: number;
  EnergySavingShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEhancedModeEn?: boolean;
  HighlightingAndShadingOfFirstLine?: boolean;
  ShadowEhancedMode?: number;
  ShadowTimeOpen?: boolean;
  GeneralDIntensityOfAblation?: number;
  GeneralDLevelOfAblation?: number;
  GeneralLIntensityOfAblation?: number;
  GeneralLLevelOfAblation?: number;
  FirstLineLightOrDark_D_Intensity?: number;
  FirstLineLightOrDark_D_Level?: number;
  FirstLineLightOrDark_L_Intensity?: number;
  FirstLineLightOrDark_L_Level?: number;
  Predecoupled_D_Intensity?: number;
  Predecoupled_D_Level?: number;
  Predecoupled_L_Intensity?: number;
  Predecoupled_L_Level?: number;
  ZeroD_Intensity?: number;
  ZeroD_Level?: number;
  OneD_Intensity?: number;
  OneD_Level?: number;
  TwoD_Intensity?: number;
  TwoD_Level?: number;
  ThreeD_Intensity?: number;
  ThreeD_Level?: number;
  FourD_Intensity?: number;
  FourD_Level?: number;
  FiveD_Intensity?: number;
  FiveD_Level?: number;
  SixD_Intensity?: number;
  SixD_Level?: number;
  SevenD_Intensity?: number;
  SevenD_Level?: number;
  EightD_Intensity?: number;
  EightD_Level?: number;
  NineD_Intensity?: number;
  NineD_Level?: number;
  TenD_Intensity?: number;
  TenD_Level?: number;
  ElevenD_Intensity?: number;
  ElevenD_Level?: number;
  TwelveD_Intensity?: number;
  TwelveD_Level?: number;
  ThirteenD_Intensity?: number;
  ThirteenD_Level?: number;
  FourteenD_Intensity?: number;
  FourteenD_Level?: number;
  FifteenD_Intensity?: number;
  FifteenD_Level?: number;
  OneL_Intensity?: number;
  OneL_Level?: number;
  TwoL_Intensity?: number;
  TwoL_Level?: number;
  ThreeL_Intensity?: number;
  ThreeL_Level?: number;
  FourL_Intensity?: number;
  FourL_Level?: number;
  FiveL_Intensity?: number;
  FiveL_Level?: number;
  SixL_Intensity?: number;
  SixL_Level?: number;
  SevenL_Intensity?: number;
  SevenL_Level?: number;
  EightL_Intensity?: number;
  EightL_Level?: number;
  NineL_Intensity?: number;
  NineL_Level?: number;
  TenL_Intensity?: number;
  TenL_Level?: number;
  ElevenL_Intensity?: number;
  ElevenL_Level?: number;
  TwelveL_Intensity?: number;
  TwelveL_Level?: number;
  ThirteenL_Intensity?: number;
  ThirteenL_Level?: number;
  FourteenL_Intensity?: number;
  FourteenL_Level?: number;
  FifteenL_Intensity?: number;
  FifteenL_Level?: number;
  SixteenL_Intensity?: number;
  SixteenL_Level?: number;
  ZeroDL_T?: number;
  OneDL_T?: number;
  TwoDL_T?: number;
  ThreeDL_T?: number;
  FourDL_T?: number;
  FiveDL_T?: number;
  SixDL_T?: number;
  SevenDL_T?: number;
  EightDL_T?: number;
  NineDL_T?: number;
  TenDL_T?: number;
  ElevenDL_T?: number;
  TwelveDL_T?: number;
  ThirteenDL_T?: number;
  FourteenDL_T?: number;
  FifteenDL_T?: number;
  SixteenDL_T?: number;
  D_Intensity?: number;
  D_Level?: number;
  LowAshSetpoint?: number;
  LowGreyBiasAdjustment?: number;
  HighAshSetpoint?: number;
  HighGreyBiasAdjustment?: number;
  MiddleGreyBiasAdjustment?: number;
  HighBrushUnit?: number;
  GreyingHighBrush?: number;
  OffColourAdjustment?: number;
  HighBrushCompensationForDusting?: number;
  AdvancedMode?: boolean;
  HighBrushUnitSettingOne?: number;
  HighBrushUnitSettingTwo?: number;
  HighBrushUnitSettingThree?: number;
  HighBrushUnitSettingFour?: number;
  HighBrushUnitSettingFive?: number;
  HighBrushUnitSettingSix?: number;
  HighBrushUnitSettingSeven?: number;
  CurrentGainR?: number;
  CurrentGainG?: number;
  CurrentGainB?: number;
}
export interface ChipRT5977ExtendProperty extends ChipRT5977ExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5977ExtendProperty';
}
export interface ChipRT5977ExtendPropertyEncoded extends ChipRT5977ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5977ExtendProperty';
}
