import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipLSExtendPropertyBase: t.Type<
  ChipLSExtendPropertyBase,
  ChipLSExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      PassThroughMode: common.Int32_0, // #2066
      RowShadow: common.Int32_0, // #2068
      CurrentRed: common.Int32_0, // #2070
      CurrentGreen: common.Int32_0, // #2072
      CurrentBlue: common.Int32_0, // #2074
      LineCharge: common.Int32_0, // #2076
      ShadowZone: common.Int32_0, // #2078
      ShadowZeroVal0: common.Int32_0, // #2080
      ShadowZeroVal1: common.Int32_0, // #2082
      ShadowZeroVal2: common.Int32_0, // #2084
      ChannelNum: common.Int32_16, // #2086
      ShadowThree: common.Int32_0, // #2088
      DryJointNum: common.Int32_0, // #2090
      RGBSeq: common.Int32_0, // #2130
      GammaStartValue: common.Int32_0, // #2142
      GammaMaxValue: common.Int32_0, // #2144
      GammaShift: common.Int32_0, // #2148
      GammaValue: common.Numeric_28, // #2150
      SystemClock: common.Int32_0, // #2169
      ShiftClock: common.Numeric_0, // #2171
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #2173
      ContrastValue: common.Int32_0, // #2175
      FriedFreuquance: common.Int32_60, // #2177
      StarRefreshRate: common.Int32_0, // #2179
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #2181
      MaxRefreshRate: common.Int32_0, // #2183
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #2187
      HighNumber: common.Int32_0, // #2189
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #2191
      PositiveScan: common.Int32_0, // #2193
      NegetiveScan: common.Int32_0, // #2195
      BrightnessEfficiency: common.Int32_0, // #2197
      VoltageClamp: common.Int32_0, // #2199
      VoltageClampEn: common.Bool_false, // #2201
      CouplingOptimization: common.Int32_0, // #2203
      ShiftLenth: common.Int32_0, // #2205
      ScanType: common.Int32_0, // #2207
      MaxBrightness: common.Int32_0, // #2211
      Version16To16: common.Int32_0, // #2213
      Version16To16List: common.XMLArray(common.Numeric, 'double'), // #2219
      BitsNum: common.Int32_2, // #2231
      SubFrameNum: common.Int32_3, // #2243
      Factor: common.Int32_0, // #2255
      RedJumpOne: common.Numeric_0, // #2267
      RedJumpTwo: common.Numeric_0, // #2269
      RedJumpThree: common.Numeric_0, // #2271
      RedJumpFour: common.Numeric_0, // #2273
      RedJumpFive: common.Numeric_0, // #2275
      GreenJumpOne: common.Numeric_0, // #2277
      GreenJumpTwo: common.Numeric_0, // #2279
      GreenJumpThree: common.Numeric_0, // #2281
      GreenJumpFour: common.Numeric_0, // #2283
      GreenJumpFive: common.Numeric_0, // #2285
      BlueJumpOne: common.Numeric_0, // #2287
      BlueJumpTwo: common.Numeric_0, // #2289
      BlueJumpThree: common.Numeric_0, // #2291
      BlueJumpFour: common.Numeric_0, // #2293
      BlueJumpFive: common.Numeric_0, // #2295
      CompensateValue: common.withDefault(common.Numeric, 10000), // #2297
      MinWidth: common.Int32_0, // #2299
      OEHiLevel: common.Int32_0, // #2301
      OELoLevel: common.Int32_0, // #2303
      ClockPhase: common.Int32_0, // #2305
      IsNewPcbVersion: common.Bool_false, // #2311
      IsLineShadowOK: common.Bool_false, // #2313
      IsRowSwitch: common.Bool_false, // #2315
      SelectRowSwitch: common.Int32_0, // #2317
      SelectRowSwitchG: common.Int32_0, // #2319
      SelectRowSwitchB: common.Int32_0, // #2321
      Select32Port: common.Int32_0, // #2323
      FirstLineRed: common.Int32_0, // #2325
      FirstLineGreen: common.Int32_0, // #2327
      FirstLineBlue: common.Int32_0, // #2329
      RDataPhase: common.Int32_0, // #2331
      GDataPhase: common.Int32_0, // #2333
      BDataPhase: common.Int32_0, // #2335
      HighFrequenceStatus: common.Int32_0, // #2337
      Mode9739: common.Int32_0, // #2339
      FixValue: common.Int32_0, // #2341
      ROScale: common.Numeric_0, // #2343
      ColEliminateUpPointOne: common.Int32_0, // #2345
      ColEliminateUpPointTwo: common.Int32_0, // #2347
      ColEliminateUpPointThree: common.Int32_0, // #2349
      ColUpVoltageOne: common.Int32_0, // #2351
      ColUpVoltageTwo: common.Int32_0, // #2353
      ColUpVoltageThree: common.Int32_0, // #2355
      CurrentThresholdVoltateOne: common.Int32_0, // #2357
      CurrentThresholdVoltateTwo: common.Int32_0, // #2359
      CurrentThresholdVoltateThree: common.Int32_0, // #2361
      ColUpDriveOne: common.Int32_0, // #2363
      ColUpDriveTwo: common.Int32_0, // #2365
      ColUpDriveThree: common.Int32_0, // #2367
      ModePinControlOne: common.Int32_0, // #2369
      ModePinControlTwo: common.Int32_0, // #2371
      ModePinControlThree: common.Int32_0, // #2373
      RowEliminateModeOne: common.Int32_0, // #2375
      RowEliminateModeTwo: common.Int32_0, // #2377
      RowEliminateModeThree: common.Int32_0, // #2379
      RowDownVoltagePointOne: common.Int32_0, // #2381
      RowDownVoltagePointTwo: common.Int32_0, // #2383
      RowDownVoltagePointThree: common.Int32_0, // #2385
      RowDownVoltageClampPointOne: common.Int32_0, // #2387
      RowDownVoltageClampPointTwo: common.Int32_0, // #2389
      RowDownVoltageClampPointThree: common.Int32_0, // #2391
      StartColorOne: common.Int32_0, // #2393
      StartColorTwo: common.Int32_0, // #2405
      StartColorThree: common.Int32_0, // #2417
      StartColorFour: common.Int32_0, // #2429
      StartScanOne: common.Int32_0, // #2441
      StartScanTwo: common.Int32_0, // #2453
      StartScanThree: common.Int32_0, // #2465
      StartScanFour: common.Int32_0, // #2477
      DutyRation: common.Int32_0, // #2489
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #2501
      RowMergeMode: common.Int32_0, // #2513
      BankPreset: common.Int32_0, // #2525
      BankPresetList: common.XMLArray(t.string, 'string'), // #2537
      BankPresetStr: common.string_empty, // #2549
      RowBankVoltageRed: common.Int32_0, // #2561
      RowBankVoltageGreen: common.Int32_0, // #2573
      RowBankVoltageBlue: common.Int32_0, // #2585
      LineClockPhase: common.Int32_0, // #2597
      LineDutyCycle: common.Int32_0, // #2609
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #2621
      LineOutPutDalay: common.Int32_0, // #2633
      RowJiangPing: common.Int32_0, // #2645
      Is18Bit: common.Int32_0, // #2657
      TotalNumber: common.Int32_0, // #2659
      BackMode: common.Int32_0, // #2671
      ModeValue: common.Int32_0, // #2683
      ModeList: common.XMLArray(t.string, 'string'), // #2685
      ErrorBegin: common.Int32_0, // #2687
      FrequenceDivsion: common.Int32_0, // #2689
      CurFlashIndex: common.Int32_0, // #2701
      CurFlashTotal: common.Int32_0, // #2713
      CurLeakageIndex: common.Int32_0, // #2725
      CurLeakageTotal: common.Int32_0, // #2773
      Value3DMax: common.Int32_4559, // #2785
      IsClickDetection: common.Int32_0, // #2797
      ModuleSwitch: common.Int32_0, // #2799
      RedOpenDetection: common.Int32_0, // #2801
      GreenOpenDetection: common.Int32_0, // #2803
      BlueOpenDetection: common.Int32_0, // #2805
      PowerLazy1: common.Int32_0, // #2807
      PowerLazy2: common.Int32_0, // #2809
      DryJointEn: common.Int32_0, // #2811
      DryJointLevel: common.Int32_0, // #2813
      RedLowGrayFirstLine: common.Int32_0, // #2815
      GreenLowGrayFirstLine: common.Int32_0, // #2827
      BlueLowGrayFirstLine: common.Int32_0, // #2839
      NoColUpVoltateR: common.Int32_2, // #2851
      NoColUpVoltateG: common.Int32_2, // #2863
      NoColUpVoltateB: common.Int32_2, // #2875
      LineNoiseCheck: common.Bool_false, // #2887
      LineNoiseNum: common.Int32_0, // #2899
      LineNoiseLab: common.Int32_0, // #2911
      RedPresentGain: common.Int32_0, // #2923
      GreenPresentGain: common.Int32_0, // #2935
      BluePresentGain: common.Int32_0, // #2947
      PreParamEnable: common.Bool_false, // #2959
      PreParamValue: common.Numeric_0, // #2971
      IsLowPower: common.Bool_false, // #2983
      LowPowerMode: common.Int32_0, // #2995
      RedResistance: common.Int32_1000, // #2997
      GreenResistance: common.Int32_1000, // #3009
      BlueResistance: common.Int32_1000, // #3047
      ConnnectUnitCount: common.Int32_1, // #3059
      UnitIcCount: common.Int32_0, // #3071
      ICNumberOrder: common.string_empty, // #3083
      TakePicturesOptimization: common.UInt8_0, // #3095
      TimeDivisionOpenOne: common.UInt8_0, // #3097
      TimeDivisionOpenTwo: common.UInt8_0, // #3099
      TimeDivisionOpenThree: common.UInt8_0, // #3101
      CaterpillarOptimizationOne: common.UInt8_0, // #3103
      CaterpillarOptimizationTwo: common.UInt8_0, // #3105
      CaterpillarOptimizationThree: common.UInt8_0, // #3107
      CouplingOptimizationOneOne: common.UInt8_0, // #3109
      CouplingOptimizationOneTwo: common.UInt8_0, // #3111
      CouplingOptimizationOneThree: common.UInt8_0, // #3113
      BlankingLevelOne: common.UInt8_0, // #3115
      BlankingLevelTwo: common.UInt8_0, // #3117
      BlankingLevelThree: common.UInt8_0, // #3119
      VC1One: common.Int32_0, // #3121
      VC1Two: common.Int32_0, // #3123
      VC1Three: common.Int32_0, // #3125
      SlowOpen1One: common.UInt8_0, // #3127
      SlowOpen1Two: common.UInt8_0, // #3129
      SlowOpen1Three: common.UInt8_0, // #3131
      SlowOpen2One: common.Int32_0, // #3133
      SlowOpen2Two: common.Int32_0, // #3135
      SlowOpen2Three: common.Int32_0, // #3137
      SlowOpen3One: common.UInt8_0, // #3139
      SlowOpen3Two: common.UInt8_0, // #3141
      SlowOpen3Three: common.UInt8_0, // #3143
      LowAshClampSwitchR: common.UInt8_0, // #3145
      LowAshClampSwitchG: common.UInt8_0, // #3147
      LowAshClampSwitchB: common.UInt8_0, // #3149
      LowAshClampOpenPositionR: common.UInt8_0, // #3151
      LowAshClampOpenPositionG: common.UInt8_0, // #3153
      LowAshClampOpenPositionB: common.UInt8_0, // #3155
      LowAshClampClosePositionR: common.UInt8_0, // #3157
      LowAshClampClosePositionG: common.UInt8_0, // #3159
      LowAshClampClosePositionB: common.UInt8_0, // #3161
      M_MREFR: common.UInt8_0, // #3163
      M_MREFG: common.UInt8_0, // #3165
      M_MREFB: common.UInt8_0, // #3167
      SV_DETR: common.UInt8_0, // #3169
      SV_DETG: common.UInt8_0, // #3171
      SV_DETB: common.UInt8_0, // #3173
      V_DET1_OPEN_R: common.UInt8_0, // #3175
      V_DET1_OPEN_G: common.UInt8_0, // #3177
      V_DET1_OPEN_B: common.UInt8_0, // #3179
      V_DET2_OPEN_R: common.UInt8_0, // #3181
      V_DET2_OPEN_G: common.UInt8_0, // #3183
      V_DET2_OPEN_B: common.UInt8_0, // #3185
      GearCurrentR: common.UInt8_0, // #3187
      GearCurrentG: common.UInt8_0, // #3189
      GearCurrentB: common.UInt8_0, // #3191
      LowGrayColorCompensationOne: common.UInt8_0, // #3193
      LowGrayColorCompensationTwo: common.UInt8_0, // #3195
      LowGrayColorCompensationThree: common.UInt8_0, // #3209
      JumpGrayCompensationOne: common.Numeric_0, // #3211
      JumpGrayCompensationTwo: common.Numeric_0, // #3213
      JumpGrayCompensationThree: common.Numeric_0, // #3215
      GainStepEn: common.Bool_false, // #3217
      GainStepVal: common.Int32_0, // #3219
      GainEditEn: common.Bool_false, // #3221
      GainEditVal: common.Int32_0, // #3223
      MidGrayColorCompensationOne: common.Int8_0, // #3225
      MidGrayColorCompensationTwo: common.Int8_0, // #3227
      MidGrayColorCompensationThree: common.Int8_0, // #3229
      HighGraySacleCompensationOne: common.Int8_0, // #3231
      HighGraySacleCompensationTwo: common.Int8_0, // #3233
      HighGraySacleCompensationThree: common.Int8_0, // #3235
      ColumnClampSwitchOne: common.UInt8_0, // #3237
      ColumnClampSwitchTwo: common.UInt8_0, // #3239
      ColumnClampSwitchThree: common.UInt8_0, // #3241
      ColumnBlankingModeOne: common.UInt8_0, // #3243
      ColumnBlankingModeTwo: common.UInt8_0, // #3245
      ColumnBlankingModeThree: common.UInt8_0, // #3247
      LineBlankingPotentialZero: common.UInt8_0, // #3249
      LineBlankingPotentialOne: common.UInt8_0, // #3273
      CorrectionState: common.Bool_false, // #3275
      NoSkipPointsSwitch: common.Int32_0,
    }),
    t.partial({
      ChipId: common.Int32, // #2092
      PmData: common.Base64, // #2094
      DmFirstData: common.Base64, // #2106
      DmSecondData: common.Base64, // #2118
      DmThridData: common.Base64, // #2146
      GammaTable: new common.BufferFromBase64('GammaTable', 512 /* SimpleMemberAccessExpression */), // #2185
      GearCurrent: common.Int32, // #2209
      IsSimplyfy: common.Bool, // #2215
      CustomGammaFlag: common.Bool, // #2217
      OEData: common.Base64, // #2307
      IPVersion: common.Int32, // #2309
      IsOld: common.Bool, // #2737
      CurGrayIndex: common.Int32, // #2749
      CurGrayTotal: common.Int32, // #2761
      Value3D: common.Int32, // #3021
      Flicker: common.Int32, // #3033
      DoubleClk: common.Int32, // #3035
      BrightMode: common.Int32, // #3197
      CorrectionDispersionOne: common.Numeric, // #3199
      CorrectionDispersionTwo: common.Numeric, // #3201
      CorrectionDispersionThree: common.Numeric, // #3203
      CalibrationcorrectionparametersOne: common.Numeric, // #3205
      CalibrationcorrectionparametersTwo: common.Numeric, // #3207
      CalibrationcorrectionparametersThree: common.Numeric, // #3251
      NCoutCon: common.Int32, // #3253
      NLR: common.Int32, // #3255
      PowerOnTimeA: common.Int32, // #3257
      PowerOnTimeB: common.Int32, // #3259
      PowerOnTimeC: common.Int32, // #3261
      PowerOnCycle: common.Int32, // #3263
      IsUseNewModule: common.Bool, // #3265
      ReadPMDataLen: common.Int32, // #3267
      ReadPMDataRegisterAddr: common.UInt32, // #3269
      ICNumber: common.Int32, // #3271
      ICNumPerLine: common.Int32, // #3277
      GammaBufferLen: common.Int32,
    }),
  ],
  'ChipLSExtendPropertyBase',
);
/**
 * Codec for {@link ChipLSExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLSBase.decompiled.cs:1901
 */
export const ChipLSExtendProperty: t.Type<
  ChipLSExtendProperty,
  ChipLSExtendPropertyEncoded,
  unknown
> = t.intersection(
  [ChipLSExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('ChipLSExtendProperty') })],
  'ChipLSExtendProperty',
);
export interface ChipLSExtendPropertyBase extends ChipBaseExtendPropey {
  ChipId?: number;
  PassThroughMode: number;
  RowShadow: number;
  CurrentRed: number;
  CurrentGreen: number;
  CurrentBlue: number;
  LineCharge: number;
  ShadowZone: number;
  ShadowZeroVal0: number;
  ShadowZeroVal1: number;
  ShadowZeroVal2: number;
  ChannelNum: number;
  ShadowThree: number;
  DryJointNum: number;
  RGBSeq: number;
  PmData?: Uint8Array;
  DmFirstData?: Uint8Array;
  DmSecondData?: Uint8Array;
  DmThridData?: Uint8Array;
  GammaStartValue: number;
  GammaMaxValue: number;
  GammaShift: number;
  GammaTable?: Uint8Array;
  GammaValue: number;
  SystemClock: number;
  ShiftClock: number;
  ShiftClockList: number[];
  ContrastValue: number;
  FriedFreuquance: number;
  StarRefreshRate: number;
  StarRefreshRateList: number[];
  MaxRefreshRate: number;
  MaxRefreshRateList: number[];
  GearCurrent?: number;
  HighNumber: number;
  HighNumberList: number[];
  PositiveScan: number;
  NegetiveScan: number;
  BrightnessEfficiency: number;
  VoltageClamp: number;
  VoltageClampEn: boolean;
  CouplingOptimization: number;
  ShiftLenth: number;
  ScanType: number;
  MaxBrightness: number;
  IsSimplyfy?: boolean;
  Version16To16: number;
  Version16To16List: number[];
  CustomGammaFlag?: boolean;
  OEData?: Uint8Array;
  BitsNum: number;
  SubFrameNum: number;
  Factor: number;
  RedJumpOne: number;
  RedJumpTwo: number;
  RedJumpThree: number;
  RedJumpFour: number;
  RedJumpFive: number;
  GreenJumpOne: number;
  GreenJumpTwo: number;
  GreenJumpThree: number;
  GreenJumpFour: number;
  GreenJumpFive: number;
  BlueJumpOne: number;
  BlueJumpTwo: number;
  BlueJumpThree: number;
  BlueJumpFour: number;
  BlueJumpFive: number;
  CompensateValue: number;
  MinWidth: number;
  OEHiLevel: number;
  OELoLevel: number;
  ClockPhase: number;
  IsNewPcbVersion: boolean;
  IPVersion?: number;
  IsOld?: boolean;
  IsLineShadowOK: boolean;
  IsRowSwitch: boolean;
  SelectRowSwitch: number;
  SelectRowSwitchG: number;
  SelectRowSwitchB: number;
  Select32Port: number;
  FirstLineRed: number;
  FirstLineGreen: number;
  FirstLineBlue: number;
  RDataPhase: number;
  GDataPhase: number;
  BDataPhase: number;
  HighFrequenceStatus: number;
  Mode9739: number;
  FixValue: number;
  ROScale: number;
  ColEliminateUpPointOne: number;
  ColEliminateUpPointTwo: number;
  ColEliminateUpPointThree: number;
  ColUpVoltageOne: number;
  ColUpVoltageTwo: number;
  ColUpVoltageThree: number;
  CurrentThresholdVoltateOne: number;
  CurrentThresholdVoltateTwo: number;
  CurrentThresholdVoltateThree: number;
  ColUpDriveOne: number;
  ColUpDriveTwo: number;
  ColUpDriveThree: number;
  ModePinControlOne: number;
  ModePinControlTwo: number;
  ModePinControlThree: number;
  RowEliminateModeOne: number;
  RowEliminateModeTwo: number;
  RowEliminateModeThree: number;
  RowDownVoltagePointOne: number;
  RowDownVoltagePointTwo: number;
  RowDownVoltagePointThree: number;
  RowDownVoltageClampPointOne: number;
  RowDownVoltageClampPointTwo: number;
  RowDownVoltageClampPointThree: number;
  StartColorOne: number;
  StartColorTwo: number;
  StartColorThree: number;
  StartColorFour: number;
  StartScanOne: number;
  StartScanTwo: number;
  StartScanThree: number;
  StartScanFour: number;
  DutyRation: number;
  DutyRationList: number[];
  RowMergeMode: number;
  BankPreset: number;
  BankPresetList: string[];
  BankPresetStr: string;
  RowBankVoltageRed: number;
  RowBankVoltageGreen: number;
  RowBankVoltageBlue: number;
  LineClockPhase: number;
  LineDutyCycle: number;
  LineDutyCycleList: number[];
  LineOutPutDalay: number;
  RowJiangPing: number;
  Is18Bit: number;
  TotalNumber: number;
  BackMode: number;
  ModeValue: number;
  ModeList: string[];
  ErrorBegin: number;
  FrequenceDivsion: number;
  CurFlashIndex: number;
  CurFlashTotal: number;
  CurLeakageIndex: number;
  CurLeakageTotal: number;
  CurGrayIndex?: number;
  CurGrayTotal?: number;
  Value3D?: number;
  Value3DMax: number;
  IsClickDetection: number;
  ModuleSwitch: number;
  RedOpenDetection: number;
  GreenOpenDetection: number;
  BlueOpenDetection: number;
  PowerLazy1: number;
  PowerLazy2: number;
  DryJointEn: number;
  DryJointLevel: number;
  RedLowGrayFirstLine: number;
  GreenLowGrayFirstLine: number;
  BlueLowGrayFirstLine: number;
  NoColUpVoltateR: number;
  NoColUpVoltateG: number;
  NoColUpVoltateB: number;
  LineNoiseCheck: boolean;
  LineNoiseNum: number;
  LineNoiseLab: number;
  RedPresentGain: number;
  GreenPresentGain: number;
  BluePresentGain: number;
  PreParamEnable: boolean;
  PreParamValue: number;
  IsLowPower: boolean;
  LowPowerMode: number;
  RedResistance: number;
  GreenResistance: number;
  BlueResistance: number;
  Flicker?: number;
  DoubleClk?: number;
  BrightMode?: number;
  ConnnectUnitCount: number;
  UnitIcCount: number;
  ICNumberOrder: string;
  TakePicturesOptimization: number;
  TimeDivisionOpenOne: number;
  TimeDivisionOpenTwo: number;
  TimeDivisionOpenThree: number;
  CaterpillarOptimizationOne: number;
  CaterpillarOptimizationTwo: number;
  CaterpillarOptimizationThree: number;
  CouplingOptimizationOneOne: number;
  CouplingOptimizationOneTwo: number;
  CouplingOptimizationOneThree: number;
  BlankingLevelOne: number;
  BlankingLevelTwo: number;
  BlankingLevelThree: number;
  VC1One: number;
  VC1Two: number;
  VC1Three: number;
  SlowOpen1One: number;
  SlowOpen1Two: number;
  SlowOpen1Three: number;
  SlowOpen2One: number;
  SlowOpen2Two: number;
  SlowOpen2Three: number;
  SlowOpen3One: number;
  SlowOpen3Two: number;
  SlowOpen3Three: number;
  LowAshClampSwitchR: number;
  LowAshClampSwitchG: number;
  LowAshClampSwitchB: number;
  LowAshClampOpenPositionR: number;
  LowAshClampOpenPositionG: number;
  LowAshClampOpenPositionB: number;
  LowAshClampClosePositionR: number;
  LowAshClampClosePositionG: number;
  LowAshClampClosePositionB: number;
  M_MREFR: number;
  M_MREFG: number;
  M_MREFB: number;
  SV_DETR: number;
  SV_DETG: number;
  SV_DETB: number;
  V_DET1_OPEN_R: number;
  V_DET1_OPEN_G: number;
  V_DET1_OPEN_B: number;
  V_DET2_OPEN_R: number;
  V_DET2_OPEN_G: number;
  V_DET2_OPEN_B: number;
  GearCurrentR: number;
  GearCurrentG: number;
  GearCurrentB: number;
  LowGrayColorCompensationOne: number;
  LowGrayColorCompensationTwo: number;
  LowGrayColorCompensationThree: number;
  CorrectionDispersionOne?: number;
  CorrectionDispersionTwo?: number;
  CorrectionDispersionThree?: number;
  CalibrationcorrectionparametersOne?: number;
  CalibrationcorrectionparametersTwo?: number;
  CalibrationcorrectionparametersThree?: number;
  JumpGrayCompensationOne: number;
  JumpGrayCompensationTwo: number;
  JumpGrayCompensationThree: number;
  GainStepEn: boolean;
  GainStepVal: number;
  GainEditEn: boolean;
  GainEditVal: number;
  MidGrayColorCompensationOne: number;
  MidGrayColorCompensationTwo: number;
  MidGrayColorCompensationThree: number;
  HighGraySacleCompensationOne: number;
  HighGraySacleCompensationTwo: number;
  HighGraySacleCompensationThree: number;
  ColumnClampSwitchOne: number;
  ColumnClampSwitchTwo: number;
  ColumnClampSwitchThree: number;
  ColumnBlankingModeOne: number;
  ColumnBlankingModeTwo: number;
  ColumnBlankingModeThree: number;
  LineBlankingPotentialZero: number;
  LineBlankingPotentialOne: number;
  NCoutCon?: number;
  NLR?: number;
  PowerOnTimeA?: number;
  PowerOnTimeB?: number;
  PowerOnTimeC?: number;
  PowerOnCycle?: number;
  IsUseNewModule?: boolean;
  ReadPMDataLen?: number;
  ReadPMDataRegisterAddr?: number;
  ICNumber?: number;
  ICNumPerLine?: number;
  CorrectionState: boolean;
  NoSkipPointsSwitch: number;
  GammaBufferLen?: number;
}
export interface ChipLSExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ChipId?: number;
  PassThroughMode: number;
  RowShadow: number;
  CurrentRed: number;
  CurrentGreen: number;
  CurrentBlue: number;
  LineCharge: number;
  ShadowZone: number;
  ShadowZeroVal0: number;
  ShadowZeroVal1: number;
  ShadowZeroVal2: number;
  ChannelNum: number;
  ShadowThree: number;
  DryJointNum: number;
  RGBSeq: number;
  PmData?: string;
  DmFirstData?: string;
  DmSecondData?: string;
  DmThridData?: string;
  GammaStartValue: number;
  GammaMaxValue: number;
  GammaShift: number;
  GammaTable?: string;
  GammaValue: number;
  SystemClock: number;
  ShiftClock: number;
  ShiftClockList: number[];
  ContrastValue: number;
  FriedFreuquance: number;
  StarRefreshRate: number;
  StarRefreshRateList: number[];
  MaxRefreshRate: number;
  MaxRefreshRateList: number[];
  GearCurrent?: number;
  HighNumber: number;
  HighNumberList: number[];
  PositiveScan: number;
  NegetiveScan: number;
  BrightnessEfficiency: number;
  VoltageClamp: number;
  VoltageClampEn: boolean;
  CouplingOptimization: number;
  ShiftLenth: number;
  ScanType: number;
  MaxBrightness: number;
  IsSimplyfy?: boolean;
  Version16To16: number;
  Version16To16List: number[];
  CustomGammaFlag?: boolean;
  OEData?: string;
  BitsNum: number;
  SubFrameNum: number;
  Factor: number;
  RedJumpOne: number;
  RedJumpTwo: number;
  RedJumpThree: number;
  RedJumpFour: number;
  RedJumpFive: number;
  GreenJumpOne: number;
  GreenJumpTwo: number;
  GreenJumpThree: number;
  GreenJumpFour: number;
  GreenJumpFive: number;
  BlueJumpOne: number;
  BlueJumpTwo: number;
  BlueJumpThree: number;
  BlueJumpFour: number;
  BlueJumpFive: number;
  CompensateValue: number;
  MinWidth: number;
  OEHiLevel: number;
  OELoLevel: number;
  ClockPhase: number;
  IsNewPcbVersion: boolean;
  IPVersion?: number;
  IsOld?: boolean;
  IsLineShadowOK: boolean;
  IsRowSwitch: boolean;
  SelectRowSwitch: number;
  SelectRowSwitchG: number;
  SelectRowSwitchB: number;
  Select32Port: number;
  FirstLineRed: number;
  FirstLineGreen: number;
  FirstLineBlue: number;
  RDataPhase: number;
  GDataPhase: number;
  BDataPhase: number;
  HighFrequenceStatus: number;
  Mode9739: number;
  FixValue: number;
  ROScale: number;
  ColEliminateUpPointOne: number;
  ColEliminateUpPointTwo: number;
  ColEliminateUpPointThree: number;
  ColUpVoltageOne: number;
  ColUpVoltageTwo: number;
  ColUpVoltageThree: number;
  CurrentThresholdVoltateOne: number;
  CurrentThresholdVoltateTwo: number;
  CurrentThresholdVoltateThree: number;
  ColUpDriveOne: number;
  ColUpDriveTwo: number;
  ColUpDriveThree: number;
  ModePinControlOne: number;
  ModePinControlTwo: number;
  ModePinControlThree: number;
  RowEliminateModeOne: number;
  RowEliminateModeTwo: number;
  RowEliminateModeThree: number;
  RowDownVoltagePointOne: number;
  RowDownVoltagePointTwo: number;
  RowDownVoltagePointThree: number;
  RowDownVoltageClampPointOne: number;
  RowDownVoltageClampPointTwo: number;
  RowDownVoltageClampPointThree: number;
  StartColorOne: number;
  StartColorTwo: number;
  StartColorThree: number;
  StartColorFour: number;
  StartScanOne: number;
  StartScanTwo: number;
  StartScanThree: number;
  StartScanFour: number;
  DutyRation: number;
  DutyRationList: number[];
  RowMergeMode: number;
  BankPreset: number;
  BankPresetList: string[];
  BankPresetStr: string;
  RowBankVoltageRed: number;
  RowBankVoltageGreen: number;
  RowBankVoltageBlue: number;
  LineClockPhase: number;
  LineDutyCycle: number;
  LineDutyCycleList: number[];
  LineOutPutDalay: number;
  RowJiangPing: number;
  Is18Bit: number;
  TotalNumber: number;
  BackMode: number;
  ModeValue: number;
  ModeList: string[];
  ErrorBegin: number;
  FrequenceDivsion: number;
  CurFlashIndex: number;
  CurFlashTotal: number;
  CurLeakageIndex: number;
  CurLeakageTotal: number;
  CurGrayIndex?: number;
  CurGrayTotal?: number;
  Value3D?: number;
  Value3DMax: number;
  IsClickDetection: number;
  ModuleSwitch: number;
  RedOpenDetection: number;
  GreenOpenDetection: number;
  BlueOpenDetection: number;
  PowerLazy1: number;
  PowerLazy2: number;
  DryJointEn: number;
  DryJointLevel: number;
  RedLowGrayFirstLine: number;
  GreenLowGrayFirstLine: number;
  BlueLowGrayFirstLine: number;
  NoColUpVoltateR: number;
  NoColUpVoltateG: number;
  NoColUpVoltateB: number;
  LineNoiseCheck: boolean;
  LineNoiseNum: number;
  LineNoiseLab: number;
  RedPresentGain: number;
  GreenPresentGain: number;
  BluePresentGain: number;
  PreParamEnable: boolean;
  PreParamValue: number;
  IsLowPower: boolean;
  LowPowerMode: number;
  RedResistance: number;
  GreenResistance: number;
  BlueResistance: number;
  Flicker?: number;
  DoubleClk?: number;
  BrightMode?: number;
  ConnnectUnitCount: number;
  UnitIcCount: number;
  ICNumberOrder: string;
  TakePicturesOptimization: number;
  TimeDivisionOpenOne: number;
  TimeDivisionOpenTwo: number;
  TimeDivisionOpenThree: number;
  CaterpillarOptimizationOne: number;
  CaterpillarOptimizationTwo: number;
  CaterpillarOptimizationThree: number;
  CouplingOptimizationOneOne: number;
  CouplingOptimizationOneTwo: number;
  CouplingOptimizationOneThree: number;
  BlankingLevelOne: number;
  BlankingLevelTwo: number;
  BlankingLevelThree: number;
  VC1One: number;
  VC1Two: number;
  VC1Three: number;
  SlowOpen1One: number;
  SlowOpen1Two: number;
  SlowOpen1Three: number;
  SlowOpen2One: number;
  SlowOpen2Two: number;
  SlowOpen2Three: number;
  SlowOpen3One: number;
  SlowOpen3Two: number;
  SlowOpen3Three: number;
  LowAshClampSwitchR: number;
  LowAshClampSwitchG: number;
  LowAshClampSwitchB: number;
  LowAshClampOpenPositionR: number;
  LowAshClampOpenPositionG: number;
  LowAshClampOpenPositionB: number;
  LowAshClampClosePositionR: number;
  LowAshClampClosePositionG: number;
  LowAshClampClosePositionB: number;
  M_MREFR: number;
  M_MREFG: number;
  M_MREFB: number;
  SV_DETR: number;
  SV_DETG: number;
  SV_DETB: number;
  V_DET1_OPEN_R: number;
  V_DET1_OPEN_G: number;
  V_DET1_OPEN_B: number;
  V_DET2_OPEN_R: number;
  V_DET2_OPEN_G: number;
  V_DET2_OPEN_B: number;
  GearCurrentR: number;
  GearCurrentG: number;
  GearCurrentB: number;
  LowGrayColorCompensationOne: number;
  LowGrayColorCompensationTwo: number;
  LowGrayColorCompensationThree: number;
  CorrectionDispersionOne?: number;
  CorrectionDispersionTwo?: number;
  CorrectionDispersionThree?: number;
  CalibrationcorrectionparametersOne?: number;
  CalibrationcorrectionparametersTwo?: number;
  CalibrationcorrectionparametersThree?: number;
  JumpGrayCompensationOne: number;
  JumpGrayCompensationTwo: number;
  JumpGrayCompensationThree: number;
  GainStepEn: boolean;
  GainStepVal: number;
  GainEditEn: boolean;
  GainEditVal: number;
  MidGrayColorCompensationOne: number;
  MidGrayColorCompensationTwo: number;
  MidGrayColorCompensationThree: number;
  HighGraySacleCompensationOne: number;
  HighGraySacleCompensationTwo: number;
  HighGraySacleCompensationThree: number;
  ColumnClampSwitchOne: number;
  ColumnClampSwitchTwo: number;
  ColumnClampSwitchThree: number;
  ColumnBlankingModeOne: number;
  ColumnBlankingModeTwo: number;
  ColumnBlankingModeThree: number;
  LineBlankingPotentialZero: number;
  LineBlankingPotentialOne: number;
  NCoutCon?: number;
  NLR?: number;
  PowerOnTimeA?: number;
  PowerOnTimeB?: number;
  PowerOnTimeC?: number;
  PowerOnCycle?: number;
  IsUseNewModule?: boolean;
  ReadPMDataLen?: number;
  ReadPMDataRegisterAddr?: number;
  ICNumber?: number;
  ICNumPerLine?: number;
  CorrectionState: boolean;
  NoSkipPointsSwitch: number;
  GammaBufferLen?: number;
}
export interface ChipLSExtendProperty extends ChipLSExtendPropertyBase {
  '@_xsi:type'?: 'ChipLSExtendProperty';
}
export interface ChipLSExtendPropertyEncoded extends ChipLSExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLSExtendProperty';
}
