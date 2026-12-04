import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9961Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:24304
 */
export const LS9961Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #24643
      SubFrameNum: common.Int32_3, // #24679
      FriedFreuquance: common.Int32_60, // #24703
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #24739
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #24763
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #24787
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #24955
      ConnnectUnitCount: common.Int32_1, // #24979
      ICNumberOrder: common.string_empty, // #25291
      ModeList: common.XMLArray(t.string, 'string'), // #25915
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #25951
      BankPresetList: common.XMLArray(t.string, 'string'), // #25963
      BankPresetStr: common.string_empty, // #26047
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #26119
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #24571
      PmData: common.Base64, // #24583
      DmFirstData: common.Base64, // #24595
      DmSecondData: common.Base64, // #24607
      DmThridData: common.Base64, // #24619
      LS9961OEData: common.Base64, // #24655
      Factor: common.Int32, // #24667
      FrequenceDivsion: common.Int32, // #24691
      SystemClock: common.Int32, // #24715
      ShiftClock: common.Numeric, // #24727
      StarRefreshRate: common.Int32, // #24751
      MaxRefreshRate: common.Int32, // #24775
      HighNumber: common.Int32, // #24799
      PositiveScan: common.Int32, // #24811
      NegetiveScan: common.Int32, // #24823
      BrightnessEfficiency: common.Int32, // #24835
      ShiftLenth: common.Int32, // #24847
      ScanType: common.Int32, // #24859
      GammaStartValue: common.Int32, // #24871
      GammaMaxValue: common.Int32, // #24883
      GammaShift: common.Int32, // #24895
      GameTable: common.Base64, // #24907
      ContrastValue: common.Int32, // #24919
      MaxBrightness: common.Int32, // #24931
      IsSimplyfy: common.Bool, // #24943
      ErrorBegin: common.Int32, // #24967
      UnitIcCount: common.Int32, // #24991
      RedJumpOne: common.Numeric, // #25003
      RedJumpTwo: common.Numeric, // #25015
      RedJumpThree: common.Numeric, // #25027
      RedJumpFour: common.Numeric, // #25039
      GreenJumpOne: common.Numeric, // #25051
      GreenJumpTwo: common.Numeric, // #25063
      GreenJumpThree: common.Numeric, // #25075
      GreenJumpFour: common.Numeric, // #25087
      BlueJumpOne: common.Numeric, // #25099
      BlueJumpTwo: common.Numeric, // #25111
      BlueJumpThree: common.Numeric, // #25123
      BlueJumpFour: common.Numeric, // #25135
      CompensateValue: common.Numeric, // #25147
      MinWidth: common.Int32, // #25159
      OEHiLevel: common.Int32, // #25171
      OELoLevel: common.Int32, // #25183
      ClockPhase: common.Int32, // #25195
      ShadowZone: common.Int32, // #25207
      ShadowZeroVal0: common.Int32, // #25219
      ShadowZeroVal1: common.Int32, // #25231
      ShadowZeroVal2: common.Int32, // #25243
      RowShadow: common.Int32, // #25255
      LineCharge: common.Int32, // #25267
      ShadowThree: common.Int32, // #25279
      ModeValue: common.Int32, // #25303
      IsLineShadowOK: common.Bool, // #25315
      IsRowSwitch: common.Bool, // #25327
      SelectRowSwitch: common.Int32, // #25339
      Select32Port: common.Int32, // #25351
      FirstLineRed: common.Int32, // #25363
      FirstLineGreen: common.Int32, // #25375
      FirstLineBlue: common.Int32, // #25387
      CurrentRed: common.Int32, // #25399
      CurrentGreen: common.Int32, // #25411
      CurrentBlue: common.Int32, // #25423
      RDataPhase: common.Int32, // #25435
      GDataPhase: common.Int32, // #25447
      BDataPhase: common.Int32, // #25459
      HighFrequenceStatus: common.Int32, // #25471
      Mode9739: common.Int32, // #25483
      PassThroughMode: common.Int32, // #25495
      FixValue: common.Int32, // #25507
      ROScale: common.Numeric, // #25519
      ColEliminateUpPointOne: common.Int32, // #25531
      ColEliminateUpPointTwo: common.Int32, // #25543
      ColEliminateUpPointThree: common.Int32, // #25555
      ColUpVoltageOne: common.Int32, // #25567
      ColUpVoltageTwo: common.Int32, // #25579
      ColUpVoltageThree: common.Int32, // #25591
      CurrentThresholdVoltateOne: common.Int32, // #25603
      CurrentThresholdVoltateTwo: common.Int32, // #25615
      CurrentThresholdVoltateThree: common.Int32, // #25627
      ColUpDriveOne: common.Int32, // #25639
      ColUpDriveTwo: common.Int32, // #25651
      ColUpDriveThree: common.Int32, // #25663
      ModePinControlOne: common.Int32, // #25675
      ModePinControlTwo: common.Int32, // #25687
      ModePinControlThree: common.Int32, // #25699
      RowEliminateModeOne: common.Int32, // #25711
      RowEliminateModeTwo: common.Int32, // #25723
      RowEliminateModeThree: common.Int32, // #25735
      RowDownVoltagePointOne: common.Int32, // #25747
      RowDownVoltagePointTwo: common.Int32, // #25759
      RowDownVoltagePointThree: common.Int32, // #25771
      RowDownVoltageClampPointOne: common.Int32, // #25783
      RowDownVoltageClampPointTwo: common.Int32, // #25795
      RowDownVoltageClampPointThree: common.Int32, // #25807
      StartColorOne: common.Int32, // #25819
      StartColorTwo: common.Int32, // #25831
      StartColorThree: common.Int32, // #25843
      StartColorFour: common.Int32, // #25855
      StartScanOne: common.Int32, // #25867
      StartScanTwo: common.Int32, // #25879
      StartScanThree: common.Int32, // #25891
      StartScanFour: common.Int32, // #25903
      DutyRation: common.Int32, // #25927
      RowMergeMode: common.Int32, // #25939
      BankPreset: common.Int32, // #25975
      RowBankVoltageRed: common.Int32, // #25987
      RowBankVoltageGreen: common.Int32, // #25999
      RowBankVoltageBlue: common.Int32, // #26011
      BackMode: common.Int32, // #26023
      LineClockPhase: common.Int32, // #26035
      LineDutyCycle: common.Int32, // #26059
      LineOutPutDalay: common.Int32, // #26071
      TotalNumber: common.Int32, // #26083
      RowJiangPing: common.Int32, // #26095
      IsLowPower: common.Bool, // #26107
      Value3D: common.Int32,
    }),
  ],
  'LS9961Data',
);
export interface LS9961Data extends t.TypeOf<typeof LS9961Data> {}
