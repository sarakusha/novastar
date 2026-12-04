import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9917Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:18848
 */
export const LS9917Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #19177
      SubFrameNum: common.Int32_3, // #19213
      FriedFreuquance: common.Int32_60, // #19237
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #19273
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #19297
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #19321
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #19801
      ModeList: common.XMLArray(t.string, 'string'), // #20377
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #20473
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'),
    }),
    t.partial({
      RGBSQ: common.Int32, // #19105
      PmData: common.Base64, // #19117
      DmFirstData: common.Base64, // #19129
      DmSecondData: common.Base64, // #19141
      DmThridData: common.Base64, // #19153
      LS9917OEData: common.Base64, // #19189
      Factor: common.Int32, // #19201
      FrequenceDivsion: common.Int32, // #19225
      SystemClock: common.Int32, // #19249
      ShiftClock: common.Numeric, // #19261
      StarRefreshRate: common.Int32, // #19285
      MaxRefreshRate: common.Int32, // #19309
      HighNumber: common.Int32, // #19333
      PositiveScan: common.Int32, // #19345
      NegetiveScan: common.Int32, // #19357
      BrightnessEfficiency: common.Int32, // #19369
      ShiftLenth: common.Int32, // #19381
      ScanType: common.Int32, // #19393
      GammaStartValue: common.Int32, // #19405
      GammaMaxValue: common.Int32, // #19417
      GammaShift: common.Int32, // #19429
      GameTable: common.Base64, // #19441
      ContrastValue: common.Int32, // #19453
      MaxBrightness: common.Int32, // #19465
      IsSimplyfy: common.Bool, // #19477
      RedJumpOne: common.Numeric, // #19489
      RedJumpTwo: common.Numeric, // #19501
      RedJumpThree: common.Numeric, // #19513
      RedJumpFour: common.Numeric, // #19525
      GreenJumpOne: common.Numeric, // #19537
      GreenJumpTwo: common.Numeric, // #19549
      GreenJumpThree: common.Numeric, // #19561
      GreenJumpFour: common.Numeric, // #19573
      BlueJumpOne: common.Numeric, // #19585
      BlueJumpTwo: common.Numeric, // #19597
      BlueJumpThree: common.Numeric, // #19609
      BlueJumpFour: common.Numeric, // #19621
      CompensateValue: common.Numeric, // #19633
      MinWidth: common.Int32, // #19645
      OEHiLevel: common.Int32, // #19657
      OELoLevel: common.Int32, // #19669
      ClockPhase: common.Int32, // #19681
      ShadowZone: common.Int32, // #19693
      ShadowZeroVal0: common.Int32, // #19705
      ShadowZeroVal1: common.Int32, // #19717
      ShadowZeroVal2: common.Int32, // #19729
      RowShadow: common.Int32, // #19741
      LineCharge: common.Int32, // #19753
      ShadowThree: common.Int32, // #19765
      ErrorBegin: common.Int32, // #19777
      IsNewPcbVersion: common.Bool, // #19789
      ModeValue: common.Int32, // #19813
      IsLineShadowOK: common.Bool, // #19825
      IsRowSwitch: common.Bool, // #19837
      Select32Port: common.Int32, // #19849
      FirstLineRed: common.Int32, // #19861
      FirstLineGreen: common.Int32, // #19873
      FirstLineBlue: common.Int32, // #19885
      RDataPhase: common.Int32, // #19897
      GDataPhase: common.Int32, // #19909
      BDataPhase: common.Int32, // #19921
      HighFrequenceStatus: common.Int32, // #19933
      Mode9739: common.Int32, // #19945
      PassThroughMode: common.Int32, // #19957
      FixValue: common.Int32, // #19969
      ROScale: common.Numeric, // #19981
      ColEliminateUpPointOne: common.Int32, // #19993
      ColEliminateUpPointTwo: common.Int32, // #20005
      ColEliminateUpPointThree: common.Int32, // #20017
      ColUpVoltageOne: common.Int32, // #20029
      ColUpVoltageTwo: common.Int32, // #20041
      ColUpVoltageThree: common.Int32, // #20053
      CurrentThresholdVoltateOne: common.Int32, // #20065
      CurrentThresholdVoltateTwo: common.Int32, // #20077
      CurrentThresholdVoltateThree: common.Int32, // #20089
      ColUpDriveOne: common.Int32, // #20101
      ColUpDriveTwo: common.Int32, // #20113
      ColUpDriveThree: common.Int32, // #20125
      ModePinControlOne: common.Int32, // #20137
      ModePinControlTwo: common.Int32, // #20149
      ModePinControlThree: common.Int32, // #20161
      RowEliminateModeOne: common.Int32, // #20173
      RowEliminateModeTwo: common.Int32, // #20185
      RowEliminateModeThree: common.Int32, // #20197
      RowDownVoltagePointOne: common.Int32, // #20209
      RowDownVoltagePointTwo: common.Int32, // #20221
      RowDownVoltagePointThree: common.Int32, // #20233
      RowDownVoltageClampPointOne: common.Int32, // #20245
      RowDownVoltageClampPointTwo: common.Int32, // #20257
      RowDownVoltageClampPointThree: common.Int32, // #20269
      StartColorOne: common.Int32, // #20281
      StartColorTwo: common.Int32, // #20293
      StartColorThree: common.Int32, // #20305
      StartColorFour: common.Int32, // #20317
      StartScanOne: common.Int32, // #20329
      StartScanTwo: common.Int32, // #20341
      StartScanThree: common.Int32, // #20353
      StartScanFour: common.Int32, // #20365
      DutyRation: common.Int32, // #20389
      RowMergeMode: common.Int32, // #20401
      RowBankVoltageRed: common.Int32, // #20413
      RowBankVoltageGreen: common.Int32, // #20425
      RowBankVoltageBlue: common.Int32, // #20437
      BackMode: common.Int32, // #20449
      LineClockPhase: common.Int32, // #20461
      LineDutyCycle: common.Int32, // #20485
      LineOutPutDalay: common.Int32, // #20497
      TotalNumber: common.Int32, // #20509
      RowJiangPing: common.Int32, // #20521
      CurFlashIndex: common.Int32, // #20533
      CurFlashTotal: common.Int32, // #20545
      CurLeakageIndex: common.Int32, // #20557
      CurLeakageTotal: common.Int32, // #20569
      CurGrayIndex: common.Int32, // #20581
      CurGrayTotal: common.Int32,
    }),
  ],
  'LS9917Data',
);
export interface LS9917Data extends t.TypeOf<typeof LS9917Data> {}
