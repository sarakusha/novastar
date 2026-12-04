import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9919Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:20756
 */
export const LS9919Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #21067
      SubFrameNum: common.Int32_3, // #21103
      FriedFreuquance: common.Int32_60, // #21127
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #21163
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #21187
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #21211
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #21679
      ModeList: common.XMLArray(t.string, 'string'), // #22195
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #22291
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'),
    }),
    t.partial({
      RGBSQ: common.Int32, // #20995
      PmData: common.Base64, // #21007
      DmFirstData: common.Base64, // #21019
      DmSecondData: common.Base64, // #21031
      DmThridData: common.Base64, // #21043
      LS9919OEData: common.Base64, // #21079
      Factor: common.Int32, // #21091
      FrequenceDivsion: common.Int32, // #21115
      SystemClock: common.Int32, // #21139
      ShiftClock: common.Numeric, // #21151
      StarRefreshRate: common.Int32, // #21175
      MaxRefreshRate: common.Int32, // #21199
      HighNumber: common.Int32, // #21223
      PositiveScan: common.Int32, // #21235
      NegetiveScan: common.Int32, // #21247
      BrightnessEfficiency: common.Int32, // #21259
      ShiftLenth: common.Int32, // #21271
      ScanType: common.Int32, // #21283
      GammaStartValue: common.Int32, // #21295
      GammaMaxValue: common.Int32, // #21307
      GammaShift: common.Int32, // #21319
      GameTable: common.Base64, // #21331
      ContrastValue: common.Int32, // #21343
      MaxBrightness: common.Int32, // #21355
      RedJumpOne: common.Numeric, // #21367
      RedJumpTwo: common.Numeric, // #21379
      RedJumpThree: common.Numeric, // #21391
      RedJumpFour: common.Numeric, // #21403
      GreenJumpOne: common.Numeric, // #21415
      GreenJumpTwo: common.Numeric, // #21427
      GreenJumpThree: common.Numeric, // #21439
      GreenJumpFour: common.Numeric, // #21451
      BlueJumpOne: common.Numeric, // #21463
      BlueJumpTwo: common.Numeric, // #21475
      BlueJumpThree: common.Numeric, // #21487
      BlueJumpFour: common.Numeric, // #21499
      CompensateValue: common.Numeric, // #21511
      MinWidth: common.Int32, // #21523
      OEHiLevel: common.Int32, // #21535
      OELoLevel: common.Int32, // #21547
      ClockPhase: common.Int32, // #21559
      ShadowZone: common.Int32, // #21571
      ShadowZeroVal0: common.Int32, // #21583
      ShadowZeroVal1: common.Int32, // #21595
      ShadowZeroVal2: common.Int32, // #21607
      RowShadow: common.Int32, // #21619
      LineCharge: common.Int32, // #21631
      ShadowThree: common.Int32, // #21643
      ErrorBegin: common.Int32, // #21655
      IsNewPcbVersion: common.Bool, // #21667
      ModeValue: common.Int32, // #21691
      IsLineShadowOK: common.Bool, // #21703
      IsRowSwitch: common.Bool, // #21715
      SelectRowSwitch: common.Int32, // #21727
      Select32Port: common.Int32, // #21739
      FirstLineRed: common.Int32, // #21751
      FirstLineGreen: common.Int32, // #21763
      FirstLineBlue: common.Int32, // #21775
      CurrentRed: common.Int32, // #21787
      CurrentGreen: common.Int32, // #21799
      CurrentBlue: common.Int32, // #21811
      RDataPhase: common.Int32, // #21823
      GDataPhase: common.Int32, // #21835
      BDataPhase: common.Int32, // #21847
      HighFrequenceStatus: common.Int32, // #21859
      Mode9739: common.Int32, // #21871
      PassThroughMode: common.Int32, // #21883
      FixValue: common.Int32, // #21895
      ROScale: common.Numeric, // #21907
      ColUpVoltageOne: common.Int32, // #21919
      ColUpVoltageTwo: common.Int32, // #21931
      ColUpVoltageThree: common.Int32, // #21943
      CurrentThresholdVoltateOne: common.Int32, // #21955
      CurrentThresholdVoltateTwo: common.Int32, // #21967
      CurrentThresholdVoltateThree: common.Int32, // #21979
      RowEliminateModeOne: common.Int32, // #21991
      RowEliminateModeTwo: common.Int32, // #22003
      RowEliminateModeThree: common.Int32, // #22015
      RowDownVoltagePointOne: common.Int32, // #22027
      RowDownVoltagePointTwo: common.Int32, // #22039
      RowDownVoltagePointThree: common.Int32, // #22051
      RowDownVoltageClampPointOne: common.Int32, // #22063
      RowDownVoltageClampPointTwo: common.Int32, // #22075
      RowDownVoltageClampPointThree: common.Int32, // #22087
      StartColorOne: common.Int32, // #22099
      StartColorTwo: common.Int32, // #22111
      StartColorThree: common.Int32, // #22123
      StartColorFour: common.Int32, // #22135
      StartScanOne: common.Int32, // #22147
      StartScanTwo: common.Int32, // #22159
      StartScanThree: common.Int32, // #22171
      StartScanFour: common.Int32, // #22183
      DutyRation: common.Int32, // #22207
      RowMergeMode: common.Int32, // #22219
      RowBankVoltageRed: common.Int32, // #22231
      RowBankVoltageGreen: common.Int32, // #22243
      RowBankVoltageBlue: common.Int32, // #22255
      BackMode: common.Int32, // #22267
      LineClockPhase: common.Int32, // #22279
      LineDutyCycle: common.Int32, // #22303
      LineOutPutDalay: common.Int32, // #22315
      TotalNumber: common.Int32, // #22327
      RowJiangPing: common.Int32, // #22339
      ROpenDetection: common.Int32, // #22351
      GOpenDetection: common.Int32, // #22363
      BOpenDetection: common.Int32,
    }),
  ],
  'LS9919Data',
);
export interface LS9919Data extends t.TypeOf<typeof LS9919Data> {}
