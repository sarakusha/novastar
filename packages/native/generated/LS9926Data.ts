import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9926Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:14720
 */
export const LS9926Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #15067
      SubFrameNum: common.Int32_3, // #15103
      FriedFreuquance: common.Int32_60, // #15127
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #15163
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #15187
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #15211
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #15331
      GammaValue: common.Numeric_28, // #15710
      ModeList: common.XMLArray(t.string, 'string'), // #16334
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #16370
      BankPresetList: common.XMLArray(t.string, 'string'), // #16382
      BankPresetStr: common.string_empty, // #16466
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #16598
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #14995
      PmData: common.Base64, // #15007
      DmFirstData: common.Base64, // #15019
      DmSecondData: common.Base64, // #15031
      DmThridData: common.Base64, // #15043
      LS9926OEData: common.Base64, // #15079
      Factor: common.Int32, // #15091
      FrequenceDivsion: common.Int32, // #15115
      SystemClock: common.Int32, // #15139
      ShiftClock: common.Numeric, // #15151
      StarRefreshRate: common.Int32, // #15175
      MaxRefreshRate: common.Int32, // #15199
      HighNumber: common.Int32, // #15223
      PositiveScan: common.Int32, // #15235
      NegetiveScan: common.Int32, // #15247
      BrightnessEfficiency: common.Int32, // #15259
      ShiftLenth: common.Int32, // #15271
      ScanType: common.Int32, // #15283
      GammaStartValue: common.Int32, // #15295
      GammaMaxValue: common.Int32, // #15307
      GammaShift: common.Int32, // #15319
      GameTable: common.Base64, // #15343
      ContrastValue: common.Int32, // #15362
      MaxBrightness: common.Int32, // #15374
      IsSimplyfy: common.Bool, // #15386
      RedJumpOne: common.Numeric, // #15398
      RedJumpTwo: common.Numeric, // #15410
      RedJumpThree: common.Numeric, // #15422
      RedJumpFour: common.Numeric, // #15434
      GreenJumpOne: common.Numeric, // #15446
      GreenJumpTwo: common.Numeric, // #15458
      GreenJumpThree: common.Numeric, // #15470
      GreenJumpFour: common.Numeric, // #15482
      BlueJumpOne: common.Numeric, // #15494
      BlueJumpTwo: common.Numeric, // #15506
      BlueJumpThree: common.Numeric, // #15518
      BlueJumpFour: common.Numeric, // #15530
      CompensateValue: common.Numeric, // #15542
      MinWidth: common.Int32, // #15554
      OEHiLevel: common.Int32, // #15566
      OELoLevel: common.Int32, // #15578
      ClockPhase: common.Int32, // #15590
      ShadowZone: common.Int32, // #15602
      ShadowZeroVal0: common.Int32, // #15614
      ShadowZeroVal1: common.Int32, // #15626
      ShadowZeroVal2: common.Int32, // #15638
      RowShadow: common.Int32, // #15650
      LineCharge: common.Int32, // #15662
      ShadowThree: common.Int32, // #15674
      ErrorBegin: common.Int32, // #15686
      IsNewPcbVersion: common.Bool, // #15698
      ModeValue: common.Int32, // #15722
      IsLineShadowOK: common.Bool, // #15734
      IsRowSwitch: common.Bool, // #15746
      SelectRowSwitch: common.Int32, // #15758
      Select32Port: common.Int32, // #15770
      FirstLineRed: common.Int32, // #15782
      FirstLineGreen: common.Int32, // #15794
      FirstLineBlue: common.Int32, // #15806
      CurrentRed: common.Int32, // #15818
      CurrentGreen: common.Int32, // #15830
      CurrentBlue: common.Int32, // #15842
      RDataPhase: common.Int32, // #15854
      GDataPhase: common.Int32, // #15866
      BDataPhase: common.Int32, // #15878
      HighFrequenceStatus: common.Int32, // #15890
      Mode9739: common.Int32, // #15902
      PassThroughMode: common.Int32, // #15914
      FixValue: common.Int32, // #15926
      ROScale: common.Numeric, // #15938
      ColEliminateUpPointOne: common.Int32, // #15950
      ColEliminateUpPointTwo: common.Int32, // #15962
      ColEliminateUpPointThree: common.Int32, // #15974
      ColUpVoltageOne: common.Int32, // #15986
      ColUpVoltageTwo: common.Int32, // #15998
      ColUpVoltageThree: common.Int32, // #16010
      CurrentThresholdVoltateOne: common.Int32, // #16022
      CurrentThresholdVoltateTwo: common.Int32, // #16034
      CurrentThresholdVoltateThree: common.Int32, // #16046
      ColUpDriveOne: common.Int32, // #16058
      ColUpDriveTwo: common.Int32, // #16070
      ColUpDriveThree: common.Int32, // #16082
      ModePinControlOne: common.Int32, // #16094
      ModePinControlTwo: common.Int32, // #16106
      ModePinControlThree: common.Int32, // #16118
      RowEliminateModeOne: common.Int32, // #16130
      RowEliminateModeTwo: common.Int32, // #16142
      RowEliminateModeThree: common.Int32, // #16154
      RowDownVoltagePointOne: common.Int32, // #16166
      RowDownVoltagePointTwo: common.Int32, // #16178
      RowDownVoltagePointThree: common.Int32, // #16190
      RowDownVoltageClampPointOne: common.Int32, // #16202
      RowDownVoltageClampPointTwo: common.Int32, // #16214
      RowDownVoltageClampPointThree: common.Int32, // #16226
      StartColorOne: common.Int32, // #16238
      StartColorTwo: common.Int32, // #16250
      StartColorThree: common.Int32, // #16262
      StartColorFour: common.Int32, // #16274
      StartScanOne: common.Int32, // #16286
      StartScanTwo: common.Int32, // #16298
      StartScanThree: common.Int32, // #16310
      StartScanFour: common.Int32, // #16322
      DutyRation: common.Int32, // #16346
      RowMergeMode: common.Int32, // #16358
      BankPreset: common.Int32, // #16394
      RowBankVoltageRed: common.Int32, // #16406
      RowBankVoltageGreen: common.Int32, // #16418
      RowBankVoltageBlue: common.Int32, // #16430
      BackMode: common.Int32, // #16442
      LineClockPhase: common.Int32, // #16454
      LineDutyCycle: common.Int32, // #16478
      LineOutPutDalay: common.Int32, // #16490
      TotalNumber: common.Int32, // #16502
      RowJiangPing: common.Int32, // #16514
      CurFlashIndex: common.Int32, // #16526
      CurFlashTotal: common.Int32, // #16538
      CurLeakageIndex: common.Int32, // #16550
      CurLeakageTotal: common.Int32, // #16562
      CurGrayIndex: common.Int32, // #16574
      CurGrayTotal: common.Int32, // #16586
      Value3D: common.Int32,
    }),
  ],
  'LS9926Data',
);
export interface LS9926Data extends t.TypeOf<typeof LS9926Data> {}
