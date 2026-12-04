import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9920Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:22854
 */
export const LS9920Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #23163
      SubFrameNum: common.Int32_3, // #23199
      FriedFreuquance: common.Int32_60, // #23223
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #23259
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #23283
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #23307
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #23775
      ModeList: common.XMLArray(t.string, 'string'), // #24291
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #24387
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'),
    }),
    t.partial({
      RGBSQ: common.Int32, // #23091
      PmData: common.Base64, // #23103
      DmFirstData: common.Base64, // #23115
      DmSecondData: common.Base64, // #23127
      DmThridData: common.Base64, // #23139
      LS9920OEData: common.Base64, // #23175
      Factor: common.Int32, // #23187
      FrequenceDivsion: common.Int32, // #23211
      SystemClock: common.Int32, // #23235
      ShiftClock: common.Numeric, // #23247
      StarRefreshRate: common.Int32, // #23271
      MaxRefreshRate: common.Int32, // #23295
      HighNumber: common.Int32, // #23319
      PositiveScan: common.Int32, // #23331
      NegetiveScan: common.Int32, // #23343
      BrightnessEfficiency: common.Int32, // #23355
      ShiftLenth: common.Int32, // #23367
      ScanType: common.Int32, // #23379
      GammaStartValue: common.Int32, // #23391
      GammaMaxValue: common.Int32, // #23403
      GammaShift: common.Int32, // #23415
      GameTable: common.Base64, // #23427
      ContrastValue: common.Int32, // #23439
      MaxBrightness: common.Int32, // #23451
      RedJumpOne: common.Numeric, // #23463
      RedJumpTwo: common.Numeric, // #23475
      RedJumpThree: common.Numeric, // #23487
      RedJumpFour: common.Numeric, // #23499
      GreenJumpOne: common.Numeric, // #23511
      GreenJumpTwo: common.Numeric, // #23523
      GreenJumpThree: common.Numeric, // #23535
      GreenJumpFour: common.Numeric, // #23547
      BlueJumpOne: common.Numeric, // #23559
      BlueJumpTwo: common.Numeric, // #23571
      BlueJumpThree: common.Numeric, // #23583
      BlueJumpFour: common.Numeric, // #23595
      CompensateValue: common.Numeric, // #23607
      MinWidth: common.Int32, // #23619
      OEHiLevel: common.Int32, // #23631
      OELoLevel: common.Int32, // #23643
      ClockPhase: common.Int32, // #23655
      ShadowZone: common.Int32, // #23667
      ShadowZeroVal0: common.Int32, // #23679
      ShadowZeroVal1: common.Int32, // #23691
      ShadowZeroVal2: common.Int32, // #23703
      RowShadow: common.Int32, // #23715
      LineCharge: common.Int32, // #23727
      ShadowThree: common.Int32, // #23739
      ErrorBegin: common.Int32, // #23751
      IsNewPcbVersion: common.Bool, // #23763
      ModeValue: common.Int32, // #23787
      IsLineShadowOK: common.Bool, // #23799
      IsRowSwitch: common.Bool, // #23811
      SelectRowSwitch: common.Int32, // #23823
      Select32Port: common.Int32, // #23835
      FirstLineRed: common.Int32, // #23847
      FirstLineGreen: common.Int32, // #23859
      FirstLineBlue: common.Int32, // #23871
      CurrentRed: common.Int32, // #23883
      CurrentGreen: common.Int32, // #23895
      CurrentBlue: common.Int32, // #23907
      RDataPhase: common.Int32, // #23919
      GDataPhase: common.Int32, // #23931
      BDataPhase: common.Int32, // #23943
      HighFrequenceStatus: common.Int32, // #23955
      Mode9739: common.Int32, // #23967
      PassThroughMode: common.Int32, // #23979
      FixValue: common.Int32, // #23991
      ROScale: common.Numeric, // #24003
      ColUpVoltageOne: common.Int32, // #24015
      ColUpVoltageTwo: common.Int32, // #24027
      ColUpVoltageThree: common.Int32, // #24039
      CurrentThresholdVoltateOne: common.Int32, // #24051
      CurrentThresholdVoltateTwo: common.Int32, // #24063
      CurrentThresholdVoltateThree: common.Int32, // #24075
      RowEliminateModeOne: common.Int32, // #24087
      RowEliminateModeTwo: common.Int32, // #24099
      RowEliminateModeThree: common.Int32, // #24111
      RowDownVoltagePointOne: common.Int32, // #24123
      RowDownVoltagePointTwo: common.Int32, // #24135
      RowDownVoltagePointThree: common.Int32, // #24147
      RowDownVoltageClampPointOne: common.Int32, // #24159
      RowDownVoltageClampPointTwo: common.Int32, // #24171
      RowDownVoltageClampPointThree: common.Int32, // #24183
      StartColorOne: common.Int32, // #24195
      StartColorTwo: common.Int32, // #24207
      StartColorThree: common.Int32, // #24219
      StartColorFour: common.Int32, // #24231
      StartScanOne: common.Int32, // #24243
      StartScanTwo: common.Int32, // #24255
      StartScanThree: common.Int32, // #24267
      StartScanFour: common.Int32, // #24279
      DutyRation: common.Int32, // #24303
      RowMergeMode: common.Int32, // #24315
      RowBankVoltageRed: common.Int32, // #24327
      RowBankVoltageGreen: common.Int32, // #24339
      RowBankVoltageBlue: common.Int32, // #24351
      BackMode: common.Int32, // #24363
      LineClockPhase: common.Int32, // #24375
      LineDutyCycle: common.Int32, // #24399
      LineOutPutDalay: common.Int32, // #24411
      TotalNumber: common.Int32, // #24423
      RowJiangPing: common.Int32, // #24435
      ROpenDetection: common.Int32, // #24447
      GOpenDetection: common.Int32, // #24459
      BOpenDetection: common.Int32,
    }),
  ],
  'LS9920Data',
);
export interface LS9920Data extends t.TypeOf<typeof LS9920Data> {}
