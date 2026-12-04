import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9935Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:12749
 */
export const LS9935Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #13126
      SubFrameNum: common.Int32_3, // #13162
      FriedFreuquance: common.Int32_60, // #13186
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #13222
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #13246
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #13270
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #13390
      GammaValue: common.Numeric_28, // #13805
      ModeList: common.XMLArray(t.string, 'string'), // #14429
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #14465
      BankPresetList: common.XMLArray(t.string, 'string'), // #14477
      BankPresetStr: common.string_empty, // #14561
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #14693
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #13054
      PmData: common.Base64, // #13066
      DmFirstData: common.Base64, // #13078
      DmSecondData: common.Base64, // #13090
      DmThridData: common.Base64, // #13102
      LS9935OEData: common.Base64, // #13138
      Factor: common.Int32, // #13150
      FrequenceDivsion: common.Int32, // #13174
      SystemClock: common.Int32, // #13198
      ShiftClock: common.Numeric, // #13210
      StarRefreshRate: common.Int32, // #13234
      MaxRefreshRate: common.Int32, // #13258
      HighNumber: common.Int32, // #13282
      PositiveScan: common.Int32, // #13294
      NegetiveScan: common.Int32, // #13306
      BrightnessEfficiency: common.Int32, // #13318
      ShiftLenth: common.Int32, // #13330
      ScanType: common.Int32, // #13342
      GammaStartValue: common.Int32, // #13354
      GammaMaxValue: common.Int32, // #13366
      GammaShift: common.Int32, // #13378
      GameTable: common.Base64, // #13402
      ContrastValue: common.Int32, // #13421
      MaxBrightness: common.Int32, // #13433
      IsSimplyfy: common.Bool, // #13445
      RedJumpOne: common.Numeric, // #13457
      RedJumpTwo: common.Numeric, // #13469
      RedJumpThree: common.Numeric, // #13481
      RedJumpFour: common.Numeric, // #13493
      GreenJumpOne: common.Numeric, // #13505
      GreenJumpTwo: common.Numeric, // #13517
      GreenJumpThree: common.Numeric, // #13529
      GreenJumpFour: common.Numeric, // #13541
      BlueJumpOne: common.Numeric, // #13553
      BlueJumpTwo: common.Numeric, // #13565
      BlueJumpThree: common.Numeric, // #13577
      BlueJumpFour: common.Numeric, // #13589
      RedCompsentionOne: common.Numeric, // #13601
      GreenCompsentionOne: common.Numeric, // #13613
      BlueCompsentionOne: common.Numeric, // #13625
      CompensateValue: common.Numeric, // #13637
      MinWidth: common.Int32, // #13649
      OEHiLevel: common.Int32, // #13661
      OELoLevel: common.Int32, // #13673
      ClockPhase: common.Int32, // #13685
      ShadowZone: common.Int32, // #13697
      ShadowZeroVal0: common.Int32, // #13709
      ShadowZeroVal1: common.Int32, // #13721
      ShadowZeroVal2: common.Int32, // #13733
      RowShadow: common.Int32, // #13745
      LineCharge: common.Int32, // #13757
      ShadowThree: common.Int32, // #13769
      ErrorBegin: common.Int32, // #13781
      IsNewPcbVersion: common.Bool, // #13793
      ModeValue: common.Int32, // #13817
      IsLineShadowOK: common.Bool, // #13829
      IsRowSwitch: common.Bool, // #13841
      SelectRowSwitch: common.Int32, // #13853
      Select32Port: common.Int32, // #13865
      FirstLineRed: common.Int32, // #13877
      FirstLineGreen: common.Int32, // #13889
      FirstLineBlue: common.Int32, // #13901
      CurrentRed: common.Int32, // #13913
      CurrentGreen: common.Int32, // #13925
      CurrentBlue: common.Int32, // #13937
      RDataPhase: common.Int32, // #13949
      GDataPhase: common.Int32, // #13961
      BDataPhase: common.Int32, // #13973
      HighFrequenceStatus: common.Int32, // #13985
      Mode9739: common.Int32, // #13997
      PassThroughMode: common.Int32, // #14009
      FixValue: common.Int32, // #14021
      ROScale: common.Numeric, // #14033
      ColEliminateUpPointOne: common.Int32, // #14045
      ColEliminateUpPointTwo: common.Int32, // #14057
      ColEliminateUpPointThree: common.Int32, // #14069
      ColUpVoltageOne: common.Int32, // #14081
      ColUpVoltageTwo: common.Int32, // #14093
      ColUpVoltageThree: common.Int32, // #14105
      CurrentThresholdVoltateOne: common.Int32, // #14117
      CurrentThresholdVoltateTwo: common.Int32, // #14129
      CurrentThresholdVoltateThree: common.Int32, // #14141
      ColUpDriveOne: common.Int32, // #14153
      ColUpDriveTwo: common.Int32, // #14165
      ColUpDriveThree: common.Int32, // #14177
      ModePinControlOne: common.Int32, // #14189
      ModePinControlTwo: common.Int32, // #14201
      ModePinControlThree: common.Int32, // #14213
      RowEliminateModeOne: common.Int32, // #14225
      RowEliminateModeTwo: common.Int32, // #14237
      RowEliminateModeThree: common.Int32, // #14249
      RowDownVoltagePointOne: common.Int32, // #14261
      RowDownVoltagePointTwo: common.Int32, // #14273
      RowDownVoltagePointThree: common.Int32, // #14285
      RowDownVoltageClampPointOne: common.Int32, // #14297
      RowDownVoltageClampPointTwo: common.Int32, // #14309
      RowDownVoltageClampPointThree: common.Int32, // #14321
      StartColorOne: common.Int32, // #14333
      StartColorTwo: common.Int32, // #14345
      StartColorThree: common.Int32, // #14357
      StartColorFour: common.Int32, // #14369
      StartScanOne: common.Int32, // #14381
      StartScanTwo: common.Int32, // #14393
      StartScanThree: common.Int32, // #14405
      StartScanFour: common.Int32, // #14417
      DutyRation: common.Int32, // #14441
      RowMergeMode: common.Int32, // #14453
      BankPreset: common.Int32, // #14489
      RowBankVoltageRed: common.Int32, // #14501
      RowBankVoltageGreen: common.Int32, // #14513
      RowBankVoltageBlue: common.Int32, // #14525
      BackMode: common.Int32, // #14537
      LineClockPhase: common.Int32, // #14549
      LineDutyCycle: common.Int32, // #14573
      LineOutPutDalay: common.Int32, // #14585
      TotalNumber: common.Int32, // #14597
      RowJiangPing: common.Int32, // #14609
      CurFlashIndex: common.Int32, // #14621
      CurFlashTotal: common.Int32, // #14633
      CurLeakageIndex: common.Int32, // #14645
      CurLeakageTotal: common.Int32, // #14657
      CurGrayIndex: common.Int32, // #14669
      CurGrayTotal: common.Int32, // #14681
      Value3D: common.Int32, // #14705
      RedOpenDetection: common.Int32, // #14717
      GreenOpenDetection: common.Int32, // #14729
      BlueOpenDetection: common.Int32, // #14741
      RedLowGrayFirstLine: common.Int32, // #14753
      GreenLowGrayFirstLine: common.Int32, // #14765
      BlueLowGrayFirstLine: common.Int32, // #14777
      RedPresentGain: common.Int32, // #14789
      GreenPresentGain: common.Int32, // #14801
      BluePresentGain: common.Int32, // #14813
      PreParamEnable: common.Bool, // #14825
      PreParamValue: common.Numeric, // #14837
      IsLowPower: common.Bool,
    }),
  ],
  'LS9935Data',
);
export interface LS9935Data extends t.TypeOf<typeof LS9935Data> {}
