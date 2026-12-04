import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9929Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:9720
 */
export const LS9929Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #10067
      SubFrameNum: common.Int32_3, // #10103
      FriedFreuquance: common.Int32_60, // #10127
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #10163
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #10187
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #10211
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #10319
      GammaValue: common.Numeric_28, // #10710
      ModeList: common.XMLArray(t.string, 'string'), // #11334
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #11370
      BankPresetList: common.XMLArray(t.string, 'string'), // #11382
      BankPresetStr: common.string_empty, // #11466
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #11598
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #9995
      PmData: common.Base64, // #10007
      DmFirstData: common.Base64, // #10019
      DmSecondData: common.Base64, // #10031
      DmThridData: common.Base64, // #10043
      LS9929OEData: common.Base64, // #10079
      Factor: common.Int32, // #10091
      FrequenceDivsion: common.Int32, // #10115
      SystemClock: common.Int32, // #10139
      ShiftClock: common.Numeric, // #10151
      StarRefreshRate: common.Int32, // #10175
      MaxRefreshRate: common.Int32, // #10199
      HighNumber: common.Int32, // #10223
      PositiveScan: common.Int32, // #10235
      NegetiveScan: common.Int32, // #10247
      BrightnessEfficiency: common.Int32, // #10259
      ShiftLenth: common.Int32, // #10271
      ScanType: common.Int32, // #10283
      GammaStartValue: common.Int32, // #10295
      GammaMaxValue: common.Int32, // #10307
      GammaShift: common.Int32, // #10331
      GameTable: common.Base64, // #10350
      ContrastValue: common.Int32, // #10362
      MaxBrightness: common.Int32, // #10374
      IsSimplyfy: common.Bool, // #10386
      RedJumpOne: common.Numeric, // #10398
      RedJumpTwo: common.Numeric, // #10410
      RedJumpThree: common.Numeric, // #10422
      RedJumpFour: common.Numeric, // #10434
      GreenJumpOne: common.Numeric, // #10446
      GreenJumpTwo: common.Numeric, // #10458
      GreenJumpThree: common.Numeric, // #10470
      GreenJumpFour: common.Numeric, // #10482
      BlueJumpOne: common.Numeric, // #10494
      BlueJumpTwo: common.Numeric, // #10506
      BlueJumpThree: common.Numeric, // #10518
      BlueJumpFour: common.Numeric, // #10530
      CompensateValue: common.Numeric, // #10542
      MinWidth: common.Int32, // #10554
      OEHiLevel: common.Int32, // #10566
      OELoLevel: common.Int32, // #10578
      ClockPhase: common.Int32, // #10590
      ShadowZone: common.Int32, // #10602
      ShadowZeroVal0: common.Int32, // #10614
      ShadowZeroVal1: common.Int32, // #10626
      ShadowZeroVal2: common.Int32, // #10638
      RowShadow: common.Int32, // #10650
      LineCharge: common.Int32, // #10662
      ShadowThree: common.Int32, // #10674
      ErrorBegin: common.Int32, // #10686
      IsNewPcbVersion: common.Bool, // #10698
      ModeValue: common.Int32, // #10722
      IsLineShadowOK: common.Bool, // #10734
      IsRowSwitch: common.Bool, // #10746
      SelectRowSwitch: common.Int32, // #10758
      Select32Port: common.Int32, // #10770
      FirstLineRed: common.Int32, // #10782
      FirstLineGreen: common.Int32, // #10794
      FirstLineBlue: common.Int32, // #10806
      CurrentRed: common.Int32, // #10818
      CurrentGreen: common.Int32, // #10830
      CurrentBlue: common.Int32, // #10842
      RDataPhase: common.Int32, // #10854
      GDataPhase: common.Int32, // #10866
      BDataPhase: common.Int32, // #10878
      HighFrequenceStatus: common.Int32, // #10890
      Mode9739: common.Int32, // #10902
      PassThroughMode: common.Int32, // #10914
      FixValue: common.Int32, // #10926
      ROScale: common.Numeric, // #10938
      ColEliminateUpPointOne: common.Int32, // #10950
      ColEliminateUpPointTwo: common.Int32, // #10962
      ColEliminateUpPointThree: common.Int32, // #10974
      ColUpVoltageOne: common.Int32, // #10986
      ColUpVoltageTwo: common.Int32, // #10998
      ColUpVoltageThree: common.Int32, // #11010
      CurrentThresholdVoltateOne: common.Int32, // #11022
      CurrentThresholdVoltateTwo: common.Int32, // #11034
      CurrentThresholdVoltateThree: common.Int32, // #11046
      ColUpDriveOne: common.Int32, // #11058
      ColUpDriveTwo: common.Int32, // #11070
      ColUpDriveThree: common.Int32, // #11082
      ModePinControlOne: common.Int32, // #11094
      ModePinControlTwo: common.Int32, // #11106
      ModePinControlThree: common.Int32, // #11118
      RowEliminateModeOne: common.Int32, // #11130
      RowEliminateModeTwo: common.Int32, // #11142
      RowEliminateModeThree: common.Int32, // #11154
      RowDownVoltagePointOne: common.Int32, // #11166
      RowDownVoltagePointTwo: common.Int32, // #11178
      RowDownVoltagePointThree: common.Int32, // #11190
      RowDownVoltageClampPointOne: common.Int32, // #11202
      RowDownVoltageClampPointTwo: common.Int32, // #11214
      RowDownVoltageClampPointThree: common.Int32, // #11226
      StartColorOne: common.Int32, // #11238
      StartColorTwo: common.Int32, // #11250
      StartColorThree: common.Int32, // #11262
      StartColorFour: common.Int32, // #11274
      StartScanOne: common.Int32, // #11286
      StartScanTwo: common.Int32, // #11298
      StartScanThree: common.Int32, // #11310
      StartScanFour: common.Int32, // #11322
      DutyRation: common.Int32, // #11346
      RowMergeMode: common.Int32, // #11358
      BankPreset: common.Int32, // #11394
      RowBankVoltageRed: common.Int32, // #11406
      RowBankVoltageGreen: common.Int32, // #11418
      RowBankVoltageBlue: common.Int32, // #11430
      BackMode: common.Int32, // #11442
      LineClockPhase: common.Int32, // #11454
      LineDutyCycle: common.Int32, // #11478
      LineOutPutDalay: common.Int32, // #11490
      TotalNumber: common.Int32, // #11502
      RowJiangPing: common.Int32, // #11514
      CurFlashIndex: common.Int32, // #11526
      CurFlashTotal: common.Int32, // #11538
      CurLeakageIndex: common.Int32, // #11550
      CurLeakageTotal: common.Int32, // #11562
      CurGrayIndex: common.Int32, // #11574
      CurGrayTotal: common.Int32, // #11586
      Value3D: common.Int32,
    }),
  ],
  'LS9929Data',
);
export interface LS9929Data extends t.TypeOf<typeof LS9929Data> {}
