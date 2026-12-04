import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9917Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:19173
 */
export const LS9917Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #19500
      SubFrameNum: common.Int32_3, // #19536
      FriedFreuquance: common.Int32_60, // #19560
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #19596
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #19620
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #19644
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #20124
      ModeList: common.XMLArray(t.string, 'string'), // #20700
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #20796
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'),
    }),
    t.partial({
      RGBSQ: common.Int32, // #19428
      PmData: common.Base64, // #19440
      DmFirstData: common.Base64, // #19452
      DmSecondData: common.Base64, // #19464
      DmThridData: common.Base64, // #19476
      LS9917OEData: common.Base64, // #19512
      Factor: common.Int32, // #19524
      FrequenceDivsion: common.Int32, // #19548
      SystemClock: common.Int32, // #19572
      ShiftClock: common.Numeric, // #19584
      StarRefreshRate: common.Int32, // #19608
      MaxRefreshRate: common.Int32, // #19632
      HighNumber: common.Int32, // #19656
      PositiveScan: common.Int32, // #19668
      NegetiveScan: common.Int32, // #19680
      BrightnessEfficiency: common.Int32, // #19692
      ShiftLenth: common.Int32, // #19704
      ScanType: common.Int32, // #19716
      GammaStartValue: common.Int32, // #19728
      GammaMaxValue: common.Int32, // #19740
      GammaShift: common.Int32, // #19752
      GameTable: common.Base64, // #19764
      ContrastValue: common.Int32, // #19776
      MaxBrightness: common.Int32, // #19788
      IsSimplyfy: common.Bool, // #19800
      RedJumpOne: common.Numeric, // #19812
      RedJumpTwo: common.Numeric, // #19824
      RedJumpThree: common.Numeric, // #19836
      RedJumpFour: common.Numeric, // #19848
      GreenJumpOne: common.Numeric, // #19860
      GreenJumpTwo: common.Numeric, // #19872
      GreenJumpThree: common.Numeric, // #19884
      GreenJumpFour: common.Numeric, // #19896
      BlueJumpOne: common.Numeric, // #19908
      BlueJumpTwo: common.Numeric, // #19920
      BlueJumpThree: common.Numeric, // #19932
      BlueJumpFour: common.Numeric, // #19944
      CompensateValue: common.Numeric, // #19956
      MinWidth: common.Int32, // #19968
      OEHiLevel: common.Int32, // #19980
      OELoLevel: common.Int32, // #19992
      ClockPhase: common.Int32, // #20004
      ShadowZone: common.Int32, // #20016
      ShadowZeroVal0: common.Int32, // #20028
      ShadowZeroVal1: common.Int32, // #20040
      ShadowZeroVal2: common.Int32, // #20052
      RowShadow: common.Int32, // #20064
      LineCharge: common.Int32, // #20076
      ShadowThree: common.Int32, // #20088
      ErrorBegin: common.Int32, // #20100
      IsNewPcbVersion: common.Bool, // #20112
      ModeValue: common.Int32, // #20136
      IsLineShadowOK: common.Bool, // #20148
      IsRowSwitch: common.Bool, // #20160
      Select32Port: common.Int32, // #20172
      FirstLineRed: common.Int32, // #20184
      FirstLineGreen: common.Int32, // #20196
      FirstLineBlue: common.Int32, // #20208
      RDataPhase: common.Int32, // #20220
      GDataPhase: common.Int32, // #20232
      BDataPhase: common.Int32, // #20244
      HighFrequenceStatus: common.Int32, // #20256
      Mode9739: common.Int32, // #20268
      PassThroughMode: common.Int32, // #20280
      FixValue: common.Int32, // #20292
      ROScale: common.Numeric, // #20304
      ColEliminateUpPointOne: common.Int32, // #20316
      ColEliminateUpPointTwo: common.Int32, // #20328
      ColEliminateUpPointThree: common.Int32, // #20340
      ColUpVoltageOne: common.Int32, // #20352
      ColUpVoltageTwo: common.Int32, // #20364
      ColUpVoltageThree: common.Int32, // #20376
      CurrentThresholdVoltateOne: common.Int32, // #20388
      CurrentThresholdVoltateTwo: common.Int32, // #20400
      CurrentThresholdVoltateThree: common.Int32, // #20412
      ColUpDriveOne: common.Int32, // #20424
      ColUpDriveTwo: common.Int32, // #20436
      ColUpDriveThree: common.Int32, // #20448
      ModePinControlOne: common.Int32, // #20460
      ModePinControlTwo: common.Int32, // #20472
      ModePinControlThree: common.Int32, // #20484
      RowEliminateModeOne: common.Int32, // #20496
      RowEliminateModeTwo: common.Int32, // #20508
      RowEliminateModeThree: common.Int32, // #20520
      RowDownVoltagePointOne: common.Int32, // #20532
      RowDownVoltagePointTwo: common.Int32, // #20544
      RowDownVoltagePointThree: common.Int32, // #20556
      RowDownVoltageClampPointOne: common.Int32, // #20568
      RowDownVoltageClampPointTwo: common.Int32, // #20580
      RowDownVoltageClampPointThree: common.Int32, // #20592
      StartColorOne: common.Int32, // #20604
      StartColorTwo: common.Int32, // #20616
      StartColorThree: common.Int32, // #20628
      StartColorFour: common.Int32, // #20640
      StartScanOne: common.Int32, // #20652
      StartScanTwo: common.Int32, // #20664
      StartScanThree: common.Int32, // #20676
      StartScanFour: common.Int32, // #20688
      DutyRation: common.Int32, // #20712
      RowMergeMode: common.Int32, // #20724
      RowBankVoltageRed: common.Int32, // #20736
      RowBankVoltageGreen: common.Int32, // #20748
      RowBankVoltageBlue: common.Int32, // #20760
      BackMode: common.Int32, // #20772
      LineClockPhase: common.Int32, // #20784
      LineDutyCycle: common.Int32, // #20808
      LineOutPutDalay: common.Int32, // #20820
      TotalNumber: common.Int32, // #20832
      RowJiangPing: common.Int32, // #20844
      CurFlashIndex: common.Int32, // #20856
      CurFlashTotal: common.Int32, // #20868
      CurLeakageIndex: common.Int32, // #20880
      CurLeakageTotal: common.Int32, // #20892
      CurGrayIndex: common.Int32, // #20904
      CurGrayTotal: common.Int32,
    }),
  ],
  'LS9917Data',
);
export interface LS9917Data extends t.TypeOf<typeof LS9917Data> {}
