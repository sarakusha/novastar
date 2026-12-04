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
      PassThroughMode: common.Int32_0, // #1959
      RowShadow: common.Int32_0, // #1961
      CurrentRed: common.Int32_0, // #1963
      CurrentGreen: common.Int32_0, // #1965
      CurrentBlue: common.Int32_0, // #1967
      LineCharge: common.Int32_0, // #1969
      ShadowZone: common.Int32_0, // #1971
      ShadowZeroVal0: common.Int32_0, // #1973
      ShadowZeroVal1: common.Int32_0, // #1975
      ShadowZeroVal2: common.Int32_0, // #1977
      ShadowThree: common.Int32_0, // #1979
      RGBSeq: common.Int32_0, // #2019
      GammaStartValue: common.Int32_0, // #2031
      GammaMaxValue: common.Int32_0, // #2033
      GammaShift: common.Int32_0, // #2037
      GammaValue: common.Numeric_28, // #2039
      SystemClock: common.Int32_0, // #2058
      ShiftClock: common.Numeric_0, // #2060
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #2062
      ContrastValue: common.Int32_0, // #2064
      FriedFreuquance: common.Int32_60, // #2066
      StarRefreshRate: common.Int32_0, // #2068
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #2070
      MaxRefreshRate: common.Int32_0, // #2072
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #2076
      HighNumber: common.Int32_0, // #2078
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #2080
      PositiveScan: common.Int32_0, // #2082
      NegetiveScan: common.Int32_0, // #2084
      BrightnessEfficiency: common.Int32_0, // #2086
      ShiftLenth: common.Int32_0, // #2088
      ScanType: common.Int32_0, // #2090
      MaxBrightness: common.Int32_0, // #2094
      Version16To16: common.Int32_0, // #2096
      Version16To16List: common.XMLArray(common.Numeric, 'double'), // #2102
      BitsNum: common.Int32_2, // #2114
      SubFrameNum: common.Int32_3, // #2126
      Factor: common.Int32_0, // #2138
      RedJumpOne: common.Numeric_0, // #2150
      RedJumpTwo: common.Numeric_0, // #2152
      RedJumpThree: common.Numeric_0, // #2154
      RedJumpFour: common.Numeric_0, // #2156
      RedJumpFive: common.Numeric_0, // #2158
      GreenJumpOne: common.Numeric_0, // #2160
      GreenJumpTwo: common.Numeric_0, // #2162
      GreenJumpThree: common.Numeric_0, // #2164
      GreenJumpFour: common.Numeric_0, // #2166
      GreenJumpFive: common.Numeric_0, // #2168
      BlueJumpOne: common.Numeric_0, // #2170
      BlueJumpTwo: common.Numeric_0, // #2172
      BlueJumpThree: common.Numeric_0, // #2174
      BlueJumpFour: common.Numeric_0, // #2176
      BlueJumpFive: common.Numeric_0, // #2178
      CompensateValue: common.Numeric_0, // #2180
      MinWidth: common.Int32_0, // #2182
      OEHiLevel: common.Int32_0, // #2184
      OELoLevel: common.Int32_0, // #2186
      ClockPhase: common.Int32_0, // #2188
      IsNewPcbVersion: common.Bool_false, // #2194
      IsLineShadowOK: common.Bool_false, // #2196
      IsRowSwitch: common.Bool_false, // #2198
      SelectRowSwitch: common.Int32_0, // #2200
      SelectRowSwitchG: common.Int32_0, // #2202
      SelectRowSwitchB: common.Int32_0, // #2204
      Select32Port: common.Int32_0, // #2206
      FirstLineRed: common.Int32_0, // #2208
      FirstLineGreen: common.Int32_0, // #2210
      FirstLineBlue: common.Int32_0, // #2212
      RDataPhase: common.Int32_0, // #2214
      GDataPhase: common.Int32_0, // #2216
      BDataPhase: common.Int32_0, // #2218
      HighFrequenceStatus: common.Int32_0, // #2220
      Mode9739: common.Int32_0, // #2222
      FixValue: common.Int32_0, // #2224
      ROScale: common.Numeric_0, // #2226
      ColEliminateUpPointOne: common.Int32_0, // #2228
      ColEliminateUpPointTwo: common.Int32_0, // #2230
      ColEliminateUpPointThree: common.Int32_0, // #2232
      ColUpVoltageOne: common.Int32_0, // #2234
      ColUpVoltageTwo: common.Int32_0, // #2236
      ColUpVoltageThree: common.Int32_0, // #2238
      CurrentThresholdVoltateOne: common.Int32_0, // #2240
      CurrentThresholdVoltateTwo: common.Int32_0, // #2242
      CurrentThresholdVoltateThree: common.Int32_0, // #2244
      ColUpDriveOne: common.Int32_0, // #2246
      ColUpDriveTwo: common.Int32_0, // #2248
      ColUpDriveThree: common.Int32_0, // #2250
      ModePinControlOne: common.Int32_0, // #2252
      ModePinControlTwo: common.Int32_0, // #2254
      ModePinControlThree: common.Int32_0, // #2256
      RowEliminateModeOne: common.Int32_0, // #2258
      RowEliminateModeTwo: common.Int32_0, // #2260
      RowEliminateModeThree: common.Int32_0, // #2262
      RowDownVoltagePointOne: common.Int32_0, // #2264
      RowDownVoltagePointTwo: common.Int32_0, // #2266
      RowDownVoltagePointThree: common.Int32_0, // #2268
      RowDownVoltageClampPointOne: common.Int32_0, // #2270
      RowDownVoltageClampPointTwo: common.Int32_0, // #2272
      RowDownVoltageClampPointThree: common.Int32_0, // #2274
      StartColorOne: common.Int32_0, // #2276
      StartColorTwo: common.Int32_0, // #2288
      StartColorThree: common.Int32_0, // #2300
      StartColorFour: common.Int32_0, // #2312
      StartScanOne: common.Int32_0, // #2324
      StartScanTwo: common.Int32_0, // #2336
      StartScanThree: common.Int32_0, // #2348
      StartScanFour: common.Int32_0, // #2360
      DutyRation: common.Int32_0, // #2372
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #2384
      RowMergeMode: common.Int32_0, // #2396
      BankPreset: common.Int32_0, // #2408
      BankPresetList: common.XMLArray(t.string, 'string'), // #2420
      BankPresetStr: common.string_empty, // #2432
      RowBankVoltageRed: common.Int32_0, // #2444
      RowBankVoltageGreen: common.Int32_0, // #2456
      RowBankVoltageBlue: common.Int32_0, // #2468
      LineClockPhase: common.Int32_0, // #2480
      LineDutyCycle: common.Int32_0, // #2492
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #2504
      LineOutPutDalay: common.Int32_0, // #2516
      RowJiangPing: common.Int32_0, // #2528
      Is18Bit: common.Int32_0, // #2540
      TotalNumber: common.Int32_0, // #2542
      BackMode: common.Int32_0, // #2554
      ModeValue: common.Int32_0, // #2566
      ModeList: common.XMLArray(t.string, 'string'), // #2568
      ErrorBegin: common.Int32_0, // #2570
      FrequenceDivsion: common.Int32_0, // #2572
      CurFlashIndex: common.Int32_0, // #2584
      CurFlashTotal: common.Int32_0, // #2596
      CurLeakageIndex: common.Int32_0, // #2608
      CurLeakageTotal: common.Int32_0, // #2656
      Value3DMax: common.Int32_4559, // #2668
      IsClickDetection: common.Int32_0, // #2680
      ModuleSwitch: common.Int32_0, // #2682
      RedOpenDetection: common.Int32_0, // #2684
      GreenOpenDetection: common.Int32_0, // #2686
      BlueOpenDetection: common.Int32_0, // #2688
      RedLowGrayFirstLine: common.Int32_0, // #2690
      GreenLowGrayFirstLine: common.Int32_0, // #2702
      BlueLowGrayFirstLine: common.Int32_0, // #2714
      NoColUpVoltateR: common.Int32_2, // #2726
      NoColUpVoltateG: common.Int32_2, // #2738
      NoColUpVoltateB: common.Int32_2, // #2750
      LineNoiseCheck: common.Bool_false, // #2762
      LineNoiseNum: common.Int32_0, // #2774
      LineNoiseLab: common.Int32_0, // #2786
      RedPresentGain: common.Int32_0, // #2798
      GreenPresentGain: common.Int32_0, // #2810
      BluePresentGain: common.Int32_0, // #2822
      PreParamEnable: common.Bool_false, // #2834
      PreParamValue: common.Numeric_0, // #2846
      IsLowPower: common.Bool_false, // #2858
      LowPowerMode: common.Int32_0, // #2870
      RedResistance: common.Int32_1000, // #2872
      GreenResistance: common.Int32_1000, // #2884
      BlueResistance: common.Int32_1000, // #2920
      ConnnectUnitCount: common.Int32_1, // #2932
      UnitIcCount: common.Int32_0, // #2944
      ICNumberOrder: common.string_empty, // #2956
      TakePicturesOptimization: common.UInt8_0, // #2968
      TimeDivisionOpenOne: common.UInt8_0, // #2970
      TimeDivisionOpenTwo: common.UInt8_0, // #2972
      TimeDivisionOpenThree: common.UInt8_0, // #2974
      CaterpillarOptimizationOne: common.UInt8_0, // #2976
      CaterpillarOptimizationTwo: common.UInt8_0, // #2978
      CaterpillarOptimizationThree: common.UInt8_0, // #2980
      CouplingOptimizationOneOne: common.UInt8_0, // #2982
      CouplingOptimizationOneTwo: common.UInt8_0, // #2984
      CouplingOptimizationOneThree: common.UInt8_0, // #2986
      BlankingLevelOne: common.UInt8_0, // #2988
      BlankingLevelTwo: common.UInt8_0, // #2990
      BlankingLevelThree: common.UInt8_0, // #2992
      VC1One: common.UInt8_0, // #2994
      VC1Two: common.UInt8_0, // #2996
      VC1Three: common.UInt8_0, // #2998
      LowGrayColorCompensationOne: common.UInt8_0, // #3000
      LowGrayColorCompensationTwo: common.UInt8_0, // #3002
      LowGrayColorCompensationThree: common.UInt8_0, // #3016
      JumpGrayCompensationOne: common.Numeric_0, // #3018
      JumpGrayCompensationTwo: common.Numeric_0, // #3020
      MidGrayColorCompensationOne: common.Int8_0, // #3022
      MidGrayColorCompensationTwo: common.Int8_0, // #3024
      MidGrayColorCompensationThree: common.Int8_0, // #3026
      HighGraySacleCompensationOne: common.Int8_0, // #3028
      HighGraySacleCompensationTwo: common.Int8_0, // #3030
      HighGraySacleCompensationThree: common.Int8_0, // #3032
      ColumnClampSwitchOne: common.UInt8_0, // #3034
      ColumnClampSwitchTwo: common.UInt8_0, // #3036
      ColumnClampSwitchThree: common.UInt8_0, // #3038
      ColumnBlankingModeOne: common.UInt8_0, // #3040
      ColumnBlankingModeTwo: common.UInt8_0, // #3042
      ColumnBlankingModeThree: common.UInt8_0, // #3044
      LineBlankingPotentialZero: common.UInt8_0, // #3046
      LineBlankingPotentialOne: common.UInt8_0, // #3062
      CorrectionState: common.Bool_false,
    }),
    t.partial({
      ChipId: common.Int32, // #1981
      PmData: common.Base64, // #1983
      DmFirstData: common.Base64, // #1995
      DmSecondData: common.Base64, // #2007
      DmThridData: common.Base64, // #2035
      GammaTable: new common.BufferFromBase64('GammaTable', 512 /* SimpleMemberAccessExpression */), // #2074
      GearCurrent: common.Int32, // #2092
      IsSimplyfy: common.Bool, // #2098
      CustomGammaFlag: common.Bool, // #2100
      OEData: common.Base64, // #2190
      IPVersion: common.Int32, // #2192
      IsOld: common.Bool, // #2620
      CurGrayIndex: common.Int32, // #2632
      CurGrayTotal: common.Int32, // #2644
      Value3D: common.Int32, // #2896
      DoubleClk: common.Int32, // #2908
      BrightMode: common.Int32, // #3004
      CorrectionDispersionOne: common.Numeric, // #3006
      CorrectionDispersionTwo: common.Numeric, // #3008
      CorrectionDispersionThree: common.Numeric, // #3010
      CalibrationcorrectionparametersOne: common.Numeric, // #3012
      CalibrationcorrectionparametersTwo: common.Numeric, // #3014
      CalibrationcorrectionparametersThree: common.Numeric, // #3048
      NCoutCon: common.Int32, // #3050
      NLR: common.Int32, // #3052
      IsUseNewModule: common.Bool, // #3054
      ReadPMDataLen: common.Int32, // #3056
      ReadPMDataRegisterAddr: common.UInt32, // #3058
      ICNumber: common.Int32, // #3060
      ICNumPerLine: common.Int32, // #3064
      GammaBufferLen: common.Int32,
    }),
  ],
  'ChipLSExtendPropertyBase',
);
/**
 * Codec for {@link ChipLSExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLSBase.decompiled.cs:1796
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
  ShadowThree: number;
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
  IsUseNewModule?: boolean;
  ReadPMDataLen?: number;
  ReadPMDataRegisterAddr?: number;
  ICNumber?: number;
  ICNumPerLine?: number;
  CorrectionState: boolean;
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
  ShadowThree: number;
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
  IsUseNewModule?: boolean;
  ReadPMDataLen?: number;
  ReadPMDataRegisterAddr?: number;
  ICNumber?: number;
  ICNumPerLine?: number;
  CorrectionState: boolean;
  GammaBufferLen?: number;
}
export interface ChipLSExtendProperty extends ChipLSExtendPropertyBase {
  '@_xsi:type'?: 'ChipLSExtendProperty';
}
export interface ChipLSExtendPropertyEncoded extends ChipLSExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLSExtendProperty';
}
