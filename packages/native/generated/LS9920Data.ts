import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9920Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:22531
 */
export const LS9920Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #22840
      SubFrameNum: common.Int32_3, // #22876
      FriedFreuquance: common.Int32_60, // #22900
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #22936
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #22960
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #22984
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #23452
      ModeList: common.XMLArray(t.string, 'string'), // #23968
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #24064
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'),
    }),
    t.partial({
      RGBSQ: common.Int32, // #22768
      PmData: common.Base64, // #22780
      DmFirstData: common.Base64, // #22792
      DmSecondData: common.Base64, // #22804
      DmThridData: common.Base64, // #22816
      LS9920OEData: common.Base64, // #22852
      Factor: common.Int32, // #22864
      FrequenceDivsion: common.Int32, // #22888
      SystemClock: common.Int32, // #22912
      ShiftClock: common.Numeric, // #22924
      StarRefreshRate: common.Int32, // #22948
      MaxRefreshRate: common.Int32, // #22972
      HighNumber: common.Int32, // #22996
      PositiveScan: common.Int32, // #23008
      NegetiveScan: common.Int32, // #23020
      BrightnessEfficiency: common.Int32, // #23032
      ShiftLenth: common.Int32, // #23044
      ScanType: common.Int32, // #23056
      GammaStartValue: common.Int32, // #23068
      GammaMaxValue: common.Int32, // #23080
      GammaShift: common.Int32, // #23092
      GameTable: common.Base64, // #23104
      ContrastValue: common.Int32, // #23116
      MaxBrightness: common.Int32, // #23128
      RedJumpOne: common.Numeric, // #23140
      RedJumpTwo: common.Numeric, // #23152
      RedJumpThree: common.Numeric, // #23164
      RedJumpFour: common.Numeric, // #23176
      GreenJumpOne: common.Numeric, // #23188
      GreenJumpTwo: common.Numeric, // #23200
      GreenJumpThree: common.Numeric, // #23212
      GreenJumpFour: common.Numeric, // #23224
      BlueJumpOne: common.Numeric, // #23236
      BlueJumpTwo: common.Numeric, // #23248
      BlueJumpThree: common.Numeric, // #23260
      BlueJumpFour: common.Numeric, // #23272
      CompensateValue: common.Numeric, // #23284
      MinWidth: common.Int32, // #23296
      OEHiLevel: common.Int32, // #23308
      OELoLevel: common.Int32, // #23320
      ClockPhase: common.Int32, // #23332
      ShadowZone: common.Int32, // #23344
      ShadowZeroVal0: common.Int32, // #23356
      ShadowZeroVal1: common.Int32, // #23368
      ShadowZeroVal2: common.Int32, // #23380
      RowShadow: common.Int32, // #23392
      LineCharge: common.Int32, // #23404
      ShadowThree: common.Int32, // #23416
      ErrorBegin: common.Int32, // #23428
      IsNewPcbVersion: common.Bool, // #23440
      ModeValue: common.Int32, // #23464
      IsLineShadowOK: common.Bool, // #23476
      IsRowSwitch: common.Bool, // #23488
      SelectRowSwitch: common.Int32, // #23500
      Select32Port: common.Int32, // #23512
      FirstLineRed: common.Int32, // #23524
      FirstLineGreen: common.Int32, // #23536
      FirstLineBlue: common.Int32, // #23548
      CurrentRed: common.Int32, // #23560
      CurrentGreen: common.Int32, // #23572
      CurrentBlue: common.Int32, // #23584
      RDataPhase: common.Int32, // #23596
      GDataPhase: common.Int32, // #23608
      BDataPhase: common.Int32, // #23620
      HighFrequenceStatus: common.Int32, // #23632
      Mode9739: common.Int32, // #23644
      PassThroughMode: common.Int32, // #23656
      FixValue: common.Int32, // #23668
      ROScale: common.Numeric, // #23680
      ColUpVoltageOne: common.Int32, // #23692
      ColUpVoltageTwo: common.Int32, // #23704
      ColUpVoltageThree: common.Int32, // #23716
      CurrentThresholdVoltateOne: common.Int32, // #23728
      CurrentThresholdVoltateTwo: common.Int32, // #23740
      CurrentThresholdVoltateThree: common.Int32, // #23752
      RowEliminateModeOne: common.Int32, // #23764
      RowEliminateModeTwo: common.Int32, // #23776
      RowEliminateModeThree: common.Int32, // #23788
      RowDownVoltagePointOne: common.Int32, // #23800
      RowDownVoltagePointTwo: common.Int32, // #23812
      RowDownVoltagePointThree: common.Int32, // #23824
      RowDownVoltageClampPointOne: common.Int32, // #23836
      RowDownVoltageClampPointTwo: common.Int32, // #23848
      RowDownVoltageClampPointThree: common.Int32, // #23860
      StartColorOne: common.Int32, // #23872
      StartColorTwo: common.Int32, // #23884
      StartColorThree: common.Int32, // #23896
      StartColorFour: common.Int32, // #23908
      StartScanOne: common.Int32, // #23920
      StartScanTwo: common.Int32, // #23932
      StartScanThree: common.Int32, // #23944
      StartScanFour: common.Int32, // #23956
      DutyRation: common.Int32, // #23980
      RowMergeMode: common.Int32, // #23992
      RowBankVoltageRed: common.Int32, // #24004
      RowBankVoltageGreen: common.Int32, // #24016
      RowBankVoltageBlue: common.Int32, // #24028
      BackMode: common.Int32, // #24040
      LineClockPhase: common.Int32, // #24052
      LineDutyCycle: common.Int32, // #24076
      LineOutPutDalay: common.Int32, // #24088
      TotalNumber: common.Int32, // #24100
      RowJiangPing: common.Int32, // #24112
      ROpenDetection: common.Int32, // #24124
      GOpenDetection: common.Int32, // #24136
      BOpenDetection: common.Int32,
    }),
  ],
  'LS9920Data',
);
export interface LS9920Data extends t.TypeOf<typeof LS9920Data> {}
