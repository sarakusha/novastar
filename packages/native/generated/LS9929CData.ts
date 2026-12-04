import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9929CData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:4616
 */
export const LS9929CData = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #4965
      SubFrameNum: common.Int32_3, // #5001
      FriedFreuquance: common.Int32_60, // #5025
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #5061
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #5085
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #5109
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #5229
      GammaValue: common.Numeric_28, // #5584
      ModeList: common.XMLArray(t.string, 'string'), // #6208
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #6244
      BankPresetList: common.XMLArray(t.string, 'string'), // #6256
      BankPresetStr: common.string_empty, // #6340
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #6460
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #4893
      PmData: common.Base64, // #4905
      DmFirstData: common.Base64, // #4917
      DmSecondData: common.Base64, // #4929
      DmThridData: common.Base64, // #4941
      LS9929COEData: common.Base64, // #4977
      Factor: common.Int32, // #4989
      FrequenceDivsion: common.Int32, // #5013
      SystemClock: common.Int32, // #5037
      ShiftClock: common.Numeric, // #5049
      StarRefreshRate: common.Int32, // #5073
      MaxRefreshRate: common.Int32, // #5097
      HighNumber: common.Int32, // #5121
      PositiveScan: common.Int32, // #5133
      NegetiveScan: common.Int32, // #5145
      BrightnessEfficiency: common.Int32, // #5157
      ShiftLenth: common.Int32, // #5169
      ScanType: common.Int32, // #5181
      GammaStartValue: common.Int32, // #5193
      GammaMaxValue: common.Int32, // #5205
      GammaShift: common.Int32, // #5217
      GameTable: common.Base64, // #5241
      ContrastValue: common.Int32, // #5260
      MaxBrightness: common.Int32, // #5272
      RedJumpOne: common.Numeric, // #5284
      RedJumpTwo: common.Numeric, // #5296
      RedJumpThree: common.Numeric, // #5308
      RedJumpFour: common.Numeric, // #5320
      GreenJumpOne: common.Numeric, // #5332
      GreenJumpTwo: common.Numeric, // #5344
      GreenJumpThree: common.Numeric, // #5356
      GreenJumpFour: common.Numeric, // #5368
      BlueJumpOne: common.Numeric, // #5380
      BlueJumpTwo: common.Numeric, // #5392
      BlueJumpThree: common.Numeric, // #5404
      BlueJumpFour: common.Numeric, // #5416
      CompensateValue: common.Numeric, // #5428
      MinWidth: common.Int32, // #5440
      OEHiLevel: common.Int32, // #5452
      OELoLevel: common.Int32, // #5464
      ClockPhase: common.Int32, // #5476
      ShadowZone: common.Int32, // #5488
      ShadowZeroVal0: common.Int32, // #5500
      ShadowZeroVal1: common.Int32, // #5512
      ShadowZeroVal2: common.Int32, // #5524
      RowShadow: common.Int32, // #5536
      LineCharge: common.Int32, // #5548
      ShadowThree: common.Int32, // #5560
      ErrorBegin: common.Int32, // #5572
      ModeValue: common.Int32, // #5596
      IsLineShadowOK: common.Bool, // #5608
      IsRowSwitch: common.Bool, // #5620
      SelectRowSwitch: common.Int32, // #5632
      Select32Port: common.Int32, // #5644
      FirstLineRed: common.Int32, // #5656
      FirstLineGreen: common.Int32, // #5668
      FirstLineBlue: common.Int32, // #5680
      CurrentRed: common.Int32, // #5692
      CurrentGreen: common.Int32, // #5704
      CurrentBlue: common.Int32, // #5716
      RDataPhase: common.Int32, // #5728
      GDataPhase: common.Int32, // #5740
      BDataPhase: common.Int32, // #5752
      HighFrequenceStatus: common.Int32, // #5764
      Mode9739: common.Int32, // #5776
      PassThroughMode: common.Int32, // #5788
      FixValue: common.Int32, // #5800
      ROScale: common.Numeric, // #5812
      ColEliminateUpPointOne: common.Int32, // #5824
      ColEliminateUpPointTwo: common.Int32, // #5836
      ColEliminateUpPointThree: common.Int32, // #5848
      ColUpVoltageOne: common.Int32, // #5860
      ColUpVoltageTwo: common.Int32, // #5872
      ColUpVoltageThree: common.Int32, // #5884
      CurrentThresholdVoltateOne: common.Int32, // #5896
      CurrentThresholdVoltateTwo: common.Int32, // #5908
      CurrentThresholdVoltateThree: common.Int32, // #5920
      ColUpDriveOne: common.Int32, // #5932
      ColUpDriveTwo: common.Int32, // #5944
      ColUpDriveThree: common.Int32, // #5956
      ModePinControlOne: common.Int32, // #5968
      ModePinControlTwo: common.Int32, // #5980
      ModePinControlThree: common.Int32, // #5992
      RowEliminateModeOne: common.Int32, // #6004
      RowEliminateModeTwo: common.Int32, // #6016
      RowEliminateModeThree: common.Int32, // #6028
      RowDownVoltagePointOne: common.Int32, // #6040
      RowDownVoltagePointTwo: common.Int32, // #6052
      RowDownVoltagePointThree: common.Int32, // #6064
      RowDownVoltageClampPointOne: common.Int32, // #6076
      RowDownVoltageClampPointTwo: common.Int32, // #6088
      RowDownVoltageClampPointThree: common.Int32, // #6100
      StartColorOne: common.Int32, // #6112
      StartColorTwo: common.Int32, // #6124
      StartColorThree: common.Int32, // #6136
      StartColorFour: common.Int32, // #6148
      StartScanOne: common.Int32, // #6160
      StartScanTwo: common.Int32, // #6172
      StartScanThree: common.Int32, // #6184
      StartScanFour: common.Int32, // #6196
      DutyRation: common.Int32, // #6220
      RowMergeMode: common.Int32, // #6232
      BankPreset: common.Int32, // #6268
      RowBankVoltageRed: common.Int32, // #6280
      RowBankVoltageGreen: common.Int32, // #6292
      RowBankVoltageBlue: common.Int32, // #6304
      BackMode: common.Int32, // #6316
      LineClockPhase: common.Int32, // #6328
      LineDutyCycle: common.Int32, // #6352
      LineOutPutDalay: common.Int32, // #6364
      TotalNumber: common.Int32, // #6376
      RowJiangPing: common.Int32, // #6388
      IsLowPower: common.Bool, // #6400
      CurLeakageIndex: common.Int32, // #6412
      CurLeakageTotal: common.Int32, // #6424
      CurGrayIndex: common.Int32, // #6436
      CurGrayTotal: common.Int32, // #6448
      Value3D: common.Int32, // #6472
      IsSimplyfy: common.Bool, // #6484
      CurFlashIndex: common.Int32, // #6496
      CurFlashTotal: common.Int32,
    }),
  ],
  'LS9929CData',
);
export interface LS9929CData extends t.TypeOf<typeof LS9929CData> {}
