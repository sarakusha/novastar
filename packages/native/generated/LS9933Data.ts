import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9933Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:2553
 */
export const LS9933Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #2900
      SubFrameNum: common.Int32_3, // #2936
      FriedFreuquance: common.Int32_60, // #2960
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #2996
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3020
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3044
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #3164
      GammaValue: common.Numeric_28, // #3519
      ModeList: common.XMLArray(t.string, 'string'), // #4143
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #4179
      BankPresetList: common.XMLArray(t.string, 'string'), // #4191
      BankPresetStr: common.string_empty, // #4275
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #4395
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #2828
      PmData: common.Base64, // #2840
      DmFirstData: common.Base64, // #2852
      DmSecondData: common.Base64, // #2864
      DmThridData: common.Base64, // #2876
      LS9933OEData: common.Base64, // #2912
      Factor: common.Int32, // #2924
      FrequenceDivsion: common.Int32, // #2948
      SystemClock: common.Int32, // #2972
      ShiftClock: common.Numeric, // #2984
      StarRefreshRate: common.Int32, // #3008
      MaxRefreshRate: common.Int32, // #3032
      HighNumber: common.Int32, // #3056
      PositiveScan: common.Int32, // #3068
      NegetiveScan: common.Int32, // #3080
      BrightnessEfficiency: common.Int32, // #3092
      ShiftLenth: common.Int32, // #3104
      ScanType: common.Int32, // #3116
      GammaStartValue: common.Int32, // #3128
      GammaMaxValue: common.Int32, // #3140
      GammaShift: common.Int32, // #3152
      GameTable: common.Base64, // #3176
      ContrastValue: common.Int32, // #3195
      MaxBrightness: common.Int32, // #3207
      RedJumpOne: common.Numeric, // #3219
      RedJumpTwo: common.Numeric, // #3231
      RedJumpThree: common.Numeric, // #3243
      RedJumpFour: common.Numeric, // #3255
      GreenJumpOne: common.Numeric, // #3267
      GreenJumpTwo: common.Numeric, // #3279
      GreenJumpThree: common.Numeric, // #3291
      GreenJumpFour: common.Numeric, // #3303
      BlueJumpOne: common.Numeric, // #3315
      BlueJumpTwo: common.Numeric, // #3327
      BlueJumpThree: common.Numeric, // #3339
      BlueJumpFour: common.Numeric, // #3351
      CompensateValue: common.Numeric, // #3363
      MinWidth: common.Int32, // #3375
      OEHiLevel: common.Int32, // #3387
      OELoLevel: common.Int32, // #3399
      ClockPhase: common.Int32, // #3411
      ShadowZone: common.Int32, // #3423
      ShadowZeroVal0: common.Int32, // #3435
      ShadowZeroVal1: common.Int32, // #3447
      ShadowZeroVal2: common.Int32, // #3459
      RowShadow: common.Int32, // #3471
      LineCharge: common.Int32, // #3483
      ShadowThree: common.Int32, // #3495
      ErrorBegin: common.Int32, // #3507
      ModeValue: common.Int32, // #3531
      IsLineShadowOK: common.Bool, // #3543
      IsRowSwitch: common.Bool, // #3555
      SelectRowSwitch: common.Int32, // #3567
      Select32Port: common.Int32, // #3579
      FirstLineRed: common.Int32, // #3591
      FirstLineGreen: common.Int32, // #3603
      FirstLineBlue: common.Int32, // #3615
      CurrentRed: common.Int32, // #3627
      CurrentGreen: common.Int32, // #3639
      CurrentBlue: common.Int32, // #3651
      RDataPhase: common.Int32, // #3663
      GDataPhase: common.Int32, // #3675
      BDataPhase: common.Int32, // #3687
      HighFrequenceStatus: common.Int32, // #3699
      Mode9739: common.Int32, // #3711
      PassThroughMode: common.Int32, // #3723
      FixValue: common.Int32, // #3735
      ROScale: common.Numeric, // #3747
      ColEliminateUpPointOne: common.Int32, // #3759
      ColEliminateUpPointTwo: common.Int32, // #3771
      ColEliminateUpPointThree: common.Int32, // #3783
      ColUpVoltageOne: common.Int32, // #3795
      ColUpVoltageTwo: common.Int32, // #3807
      ColUpVoltageThree: common.Int32, // #3819
      CurrentThresholdVoltateOne: common.Int32, // #3831
      CurrentThresholdVoltateTwo: common.Int32, // #3843
      CurrentThresholdVoltateThree: common.Int32, // #3855
      ColUpDriveOne: common.Int32, // #3867
      ColUpDriveTwo: common.Int32, // #3879
      ColUpDriveThree: common.Int32, // #3891
      ModePinControlOne: common.Int32, // #3903
      ModePinControlTwo: common.Int32, // #3915
      ModePinControlThree: common.Int32, // #3927
      RowEliminateModeOne: common.Int32, // #3939
      RowEliminateModeTwo: common.Int32, // #3951
      RowEliminateModeThree: common.Int32, // #3963
      RowDownVoltagePointOne: common.Int32, // #3975
      RowDownVoltagePointTwo: common.Int32, // #3987
      RowDownVoltagePointThree: common.Int32, // #3999
      RowDownVoltageClampPointOne: common.Int32, // #4011
      RowDownVoltageClampPointTwo: common.Int32, // #4023
      RowDownVoltageClampPointThree: common.Int32, // #4035
      StartColorOne: common.Int32, // #4047
      StartColorTwo: common.Int32, // #4059
      StartColorThree: common.Int32, // #4071
      StartColorFour: common.Int32, // #4083
      StartScanOne: common.Int32, // #4095
      StartScanTwo: common.Int32, // #4107
      StartScanThree: common.Int32, // #4119
      StartScanFour: common.Int32, // #4131
      DutyRation: common.Int32, // #4155
      RowMergeMode: common.Int32, // #4167
      BankPreset: common.Int32, // #4203
      RowBankVoltageRed: common.Int32, // #4215
      RowBankVoltageGreen: common.Int32, // #4227
      RowBankVoltageBlue: common.Int32, // #4239
      BackMode: common.Int32, // #4251
      LineClockPhase: common.Int32, // #4263
      LineDutyCycle: common.Int32, // #4287
      LineOutPutDalay: common.Int32, // #4299
      TotalNumber: common.Int32, // #4311
      RowJiangPing: common.Int32, // #4323
      IsLowPower: common.Bool, // #4335
      CurLeakageIndex: common.Int32, // #4347
      CurLeakageTotal: common.Int32, // #4359
      CurGrayIndex: common.Int32, // #4371
      CurGrayTotal: common.Int32, // #4383
      Value3D: common.Int32, // #4407
      IsSimplyfy: common.Bool, // #4419
      CurFlashIndex: common.Int32, // #4431
      CurFlashTotal: common.Int32,
    }),
  ],
  'LS9933Data',
);
export interface LS9933Data extends t.TypeOf<typeof LS9933Data> {}
