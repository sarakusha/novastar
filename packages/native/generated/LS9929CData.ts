import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9929CData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:4925
 */
export const LS9929CData = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #5272
      SubFrameNum: common.Int32_3, // #5308
      FriedFreuquance: common.Int32_60, // #5332
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #5368
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #5392
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #5416
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #5536
      GammaValue: common.Numeric_28, // #5891
      ModeList: common.XMLArray(t.string, 'string'), // #6515
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #6551
      BankPresetList: common.XMLArray(t.string, 'string'), // #6563
      BankPresetStr: common.string_empty, // #6647
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #6767
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #5200
      PmData: common.Base64, // #5212
      DmFirstData: common.Base64, // #5224
      DmSecondData: common.Base64, // #5236
      DmThridData: common.Base64, // #5248
      LS9929COEData: common.Base64, // #5284
      Factor: common.Int32, // #5296
      FrequenceDivsion: common.Int32, // #5320
      SystemClock: common.Int32, // #5344
      ShiftClock: common.Numeric, // #5356
      StarRefreshRate: common.Int32, // #5380
      MaxRefreshRate: common.Int32, // #5404
      HighNumber: common.Int32, // #5428
      PositiveScan: common.Int32, // #5440
      NegetiveScan: common.Int32, // #5452
      BrightnessEfficiency: common.Int32, // #5464
      ShiftLenth: common.Int32, // #5476
      ScanType: common.Int32, // #5488
      GammaStartValue: common.Int32, // #5500
      GammaMaxValue: common.Int32, // #5512
      GammaShift: common.Int32, // #5524
      GameTable: common.Base64, // #5548
      ContrastValue: common.Int32, // #5567
      MaxBrightness: common.Int32, // #5579
      RedJumpOne: common.Numeric, // #5591
      RedJumpTwo: common.Numeric, // #5603
      RedJumpThree: common.Numeric, // #5615
      RedJumpFour: common.Numeric, // #5627
      GreenJumpOne: common.Numeric, // #5639
      GreenJumpTwo: common.Numeric, // #5651
      GreenJumpThree: common.Numeric, // #5663
      GreenJumpFour: common.Numeric, // #5675
      BlueJumpOne: common.Numeric, // #5687
      BlueJumpTwo: common.Numeric, // #5699
      BlueJumpThree: common.Numeric, // #5711
      BlueJumpFour: common.Numeric, // #5723
      CompensateValue: common.Numeric, // #5735
      MinWidth: common.Int32, // #5747
      OEHiLevel: common.Int32, // #5759
      OELoLevel: common.Int32, // #5771
      ClockPhase: common.Int32, // #5783
      ShadowZone: common.Int32, // #5795
      ShadowZeroVal0: common.Int32, // #5807
      ShadowZeroVal1: common.Int32, // #5819
      ShadowZeroVal2: common.Int32, // #5831
      RowShadow: common.Int32, // #5843
      LineCharge: common.Int32, // #5855
      ShadowThree: common.Int32, // #5867
      ErrorBegin: common.Int32, // #5879
      ModeValue: common.Int32, // #5903
      IsLineShadowOK: common.Bool, // #5915
      IsRowSwitch: common.Bool, // #5927
      SelectRowSwitch: common.Int32, // #5939
      Select32Port: common.Int32, // #5951
      FirstLineRed: common.Int32, // #5963
      FirstLineGreen: common.Int32, // #5975
      FirstLineBlue: common.Int32, // #5987
      CurrentRed: common.Int32, // #5999
      CurrentGreen: common.Int32, // #6011
      CurrentBlue: common.Int32, // #6023
      RDataPhase: common.Int32, // #6035
      GDataPhase: common.Int32, // #6047
      BDataPhase: common.Int32, // #6059
      HighFrequenceStatus: common.Int32, // #6071
      Mode9739: common.Int32, // #6083
      PassThroughMode: common.Int32, // #6095
      FixValue: common.Int32, // #6107
      ROScale: common.Numeric, // #6119
      ColEliminateUpPointOne: common.Int32, // #6131
      ColEliminateUpPointTwo: common.Int32, // #6143
      ColEliminateUpPointThree: common.Int32, // #6155
      ColUpVoltageOne: common.Int32, // #6167
      ColUpVoltageTwo: common.Int32, // #6179
      ColUpVoltageThree: common.Int32, // #6191
      CurrentThresholdVoltateOne: common.Int32, // #6203
      CurrentThresholdVoltateTwo: common.Int32, // #6215
      CurrentThresholdVoltateThree: common.Int32, // #6227
      ColUpDriveOne: common.Int32, // #6239
      ColUpDriveTwo: common.Int32, // #6251
      ColUpDriveThree: common.Int32, // #6263
      ModePinControlOne: common.Int32, // #6275
      ModePinControlTwo: common.Int32, // #6287
      ModePinControlThree: common.Int32, // #6299
      RowEliminateModeOne: common.Int32, // #6311
      RowEliminateModeTwo: common.Int32, // #6323
      RowEliminateModeThree: common.Int32, // #6335
      RowDownVoltagePointOne: common.Int32, // #6347
      RowDownVoltagePointTwo: common.Int32, // #6359
      RowDownVoltagePointThree: common.Int32, // #6371
      RowDownVoltageClampPointOne: common.Int32, // #6383
      RowDownVoltageClampPointTwo: common.Int32, // #6395
      RowDownVoltageClampPointThree: common.Int32, // #6407
      StartColorOne: common.Int32, // #6419
      StartColorTwo: common.Int32, // #6431
      StartColorThree: common.Int32, // #6443
      StartColorFour: common.Int32, // #6455
      StartScanOne: common.Int32, // #6467
      StartScanTwo: common.Int32, // #6479
      StartScanThree: common.Int32, // #6491
      StartScanFour: common.Int32, // #6503
      DutyRation: common.Int32, // #6527
      RowMergeMode: common.Int32, // #6539
      BankPreset: common.Int32, // #6575
      RowBankVoltageRed: common.Int32, // #6587
      RowBankVoltageGreen: common.Int32, // #6599
      RowBankVoltageBlue: common.Int32, // #6611
      BackMode: common.Int32, // #6623
      LineClockPhase: common.Int32, // #6635
      LineDutyCycle: common.Int32, // #6659
      LineOutPutDalay: common.Int32, // #6671
      TotalNumber: common.Int32, // #6683
      RowJiangPing: common.Int32, // #6695
      IsLowPower: common.Bool, // #6707
      CurLeakageIndex: common.Int32, // #6719
      CurLeakageTotal: common.Int32, // #6731
      CurGrayIndex: common.Int32, // #6743
      CurGrayTotal: common.Int32, // #6755
      Value3D: common.Int32, // #6779
      IsSimplyfy: common.Bool, // #6791
      CurFlashIndex: common.Int32, // #6803
      CurFlashTotal: common.Int32,
    }),
  ],
  'LS9929CData',
);
export interface LS9929CData extends t.TypeOf<typeof LS9929CData> {}
