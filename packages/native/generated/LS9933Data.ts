import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9933Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:2860
 */
export const LS9933Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #3207
      SubFrameNum: common.Int32_3, // #3243
      FriedFreuquance: common.Int32_60, // #3267
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #3303
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3327
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3351
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #3471
      GammaValue: common.Numeric_28, // #3826
      ModeList: common.XMLArray(t.string, 'string'), // #4450
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #4486
      BankPresetList: common.XMLArray(t.string, 'string'), // #4498
      BankPresetStr: common.string_empty, // #4582
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #4702
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #3135
      PmData: common.Base64, // #3147
      DmFirstData: common.Base64, // #3159
      DmSecondData: common.Base64, // #3171
      DmThridData: common.Base64, // #3183
      LS9933OEData: common.Base64, // #3219
      Factor: common.Int32, // #3231
      FrequenceDivsion: common.Int32, // #3255
      SystemClock: common.Int32, // #3279
      ShiftClock: common.Numeric, // #3291
      StarRefreshRate: common.Int32, // #3315
      MaxRefreshRate: common.Int32, // #3339
      HighNumber: common.Int32, // #3363
      PositiveScan: common.Int32, // #3375
      NegetiveScan: common.Int32, // #3387
      BrightnessEfficiency: common.Int32, // #3399
      ShiftLenth: common.Int32, // #3411
      ScanType: common.Int32, // #3423
      GammaStartValue: common.Int32, // #3435
      GammaMaxValue: common.Int32, // #3447
      GammaShift: common.Int32, // #3459
      GameTable: common.Base64, // #3483
      ContrastValue: common.Int32, // #3502
      MaxBrightness: common.Int32, // #3514
      RedJumpOne: common.Numeric, // #3526
      RedJumpTwo: common.Numeric, // #3538
      RedJumpThree: common.Numeric, // #3550
      RedJumpFour: common.Numeric, // #3562
      GreenJumpOne: common.Numeric, // #3574
      GreenJumpTwo: common.Numeric, // #3586
      GreenJumpThree: common.Numeric, // #3598
      GreenJumpFour: common.Numeric, // #3610
      BlueJumpOne: common.Numeric, // #3622
      BlueJumpTwo: common.Numeric, // #3634
      BlueJumpThree: common.Numeric, // #3646
      BlueJumpFour: common.Numeric, // #3658
      CompensateValue: common.Numeric, // #3670
      MinWidth: common.Int32, // #3682
      OEHiLevel: common.Int32, // #3694
      OELoLevel: common.Int32, // #3706
      ClockPhase: common.Int32, // #3718
      ShadowZone: common.Int32, // #3730
      ShadowZeroVal0: common.Int32, // #3742
      ShadowZeroVal1: common.Int32, // #3754
      ShadowZeroVal2: common.Int32, // #3766
      RowShadow: common.Int32, // #3778
      LineCharge: common.Int32, // #3790
      ShadowThree: common.Int32, // #3802
      ErrorBegin: common.Int32, // #3814
      ModeValue: common.Int32, // #3838
      IsLineShadowOK: common.Bool, // #3850
      IsRowSwitch: common.Bool, // #3862
      SelectRowSwitch: common.Int32, // #3874
      Select32Port: common.Int32, // #3886
      FirstLineRed: common.Int32, // #3898
      FirstLineGreen: common.Int32, // #3910
      FirstLineBlue: common.Int32, // #3922
      CurrentRed: common.Int32, // #3934
      CurrentGreen: common.Int32, // #3946
      CurrentBlue: common.Int32, // #3958
      RDataPhase: common.Int32, // #3970
      GDataPhase: common.Int32, // #3982
      BDataPhase: common.Int32, // #3994
      HighFrequenceStatus: common.Int32, // #4006
      Mode9739: common.Int32, // #4018
      PassThroughMode: common.Int32, // #4030
      FixValue: common.Int32, // #4042
      ROScale: common.Numeric, // #4054
      ColEliminateUpPointOne: common.Int32, // #4066
      ColEliminateUpPointTwo: common.Int32, // #4078
      ColEliminateUpPointThree: common.Int32, // #4090
      ColUpVoltageOne: common.Int32, // #4102
      ColUpVoltageTwo: common.Int32, // #4114
      ColUpVoltageThree: common.Int32, // #4126
      CurrentThresholdVoltateOne: common.Int32, // #4138
      CurrentThresholdVoltateTwo: common.Int32, // #4150
      CurrentThresholdVoltateThree: common.Int32, // #4162
      ColUpDriveOne: common.Int32, // #4174
      ColUpDriveTwo: common.Int32, // #4186
      ColUpDriveThree: common.Int32, // #4198
      ModePinControlOne: common.Int32, // #4210
      ModePinControlTwo: common.Int32, // #4222
      ModePinControlThree: common.Int32, // #4234
      RowEliminateModeOne: common.Int32, // #4246
      RowEliminateModeTwo: common.Int32, // #4258
      RowEliminateModeThree: common.Int32, // #4270
      RowDownVoltagePointOne: common.Int32, // #4282
      RowDownVoltagePointTwo: common.Int32, // #4294
      RowDownVoltagePointThree: common.Int32, // #4306
      RowDownVoltageClampPointOne: common.Int32, // #4318
      RowDownVoltageClampPointTwo: common.Int32, // #4330
      RowDownVoltageClampPointThree: common.Int32, // #4342
      StartColorOne: common.Int32, // #4354
      StartColorTwo: common.Int32, // #4366
      StartColorThree: common.Int32, // #4378
      StartColorFour: common.Int32, // #4390
      StartScanOne: common.Int32, // #4402
      StartScanTwo: common.Int32, // #4414
      StartScanThree: common.Int32, // #4426
      StartScanFour: common.Int32, // #4438
      DutyRation: common.Int32, // #4462
      RowMergeMode: common.Int32, // #4474
      BankPreset: common.Int32, // #4510
      RowBankVoltageRed: common.Int32, // #4522
      RowBankVoltageGreen: common.Int32, // #4534
      RowBankVoltageBlue: common.Int32, // #4546
      BackMode: common.Int32, // #4558
      LineClockPhase: common.Int32, // #4570
      LineDutyCycle: common.Int32, // #4594
      LineOutPutDalay: common.Int32, // #4606
      TotalNumber: common.Int32, // #4618
      RowJiangPing: common.Int32, // #4630
      IsLowPower: common.Bool, // #4642
      CurLeakageIndex: common.Int32, // #4654
      CurLeakageTotal: common.Int32, // #4666
      CurGrayIndex: common.Int32, // #4678
      CurGrayTotal: common.Int32, // #4690
      Value3D: common.Int32, // #4714
      IsSimplyfy: common.Bool, // #4726
      CurFlashIndex: common.Int32, // #4738
      CurFlashTotal: common.Int32,
    }),
  ],
  'LS9933Data',
);
export interface LS9933Data extends t.TypeOf<typeof LS9933Data> {}
