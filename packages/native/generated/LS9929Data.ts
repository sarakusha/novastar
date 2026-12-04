import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9929Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:9395
 */
export const LS9929Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #9744
      SubFrameNum: common.Int32_3, // #9780
      FriedFreuquance: common.Int32_60, // #9804
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #9840
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #9864
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #9888
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #9996
      GammaValue: common.Numeric_28, // #10387
      ModeList: common.XMLArray(t.string, 'string'), // #11011
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #11047
      BankPresetList: common.XMLArray(t.string, 'string'), // #11059
      BankPresetStr: common.string_empty, // #11143
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #11275
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #9672
      PmData: common.Base64, // #9684
      DmFirstData: common.Base64, // #9696
      DmSecondData: common.Base64, // #9708
      DmThridData: common.Base64, // #9720
      LS9929OEData: common.Base64, // #9756
      Factor: common.Int32, // #9768
      FrequenceDivsion: common.Int32, // #9792
      SystemClock: common.Int32, // #9816
      ShiftClock: common.Numeric, // #9828
      StarRefreshRate: common.Int32, // #9852
      MaxRefreshRate: common.Int32, // #9876
      HighNumber: common.Int32, // #9900
      PositiveScan: common.Int32, // #9912
      NegetiveScan: common.Int32, // #9924
      BrightnessEfficiency: common.Int32, // #9936
      ShiftLenth: common.Int32, // #9948
      ScanType: common.Int32, // #9960
      GammaStartValue: common.Int32, // #9972
      GammaMaxValue: common.Int32, // #9984
      GammaShift: common.Int32, // #10008
      GameTable: common.Base64, // #10027
      ContrastValue: common.Int32, // #10039
      MaxBrightness: common.Int32, // #10051
      IsSimplyfy: common.Bool, // #10063
      RedJumpOne: common.Numeric, // #10075
      RedJumpTwo: common.Numeric, // #10087
      RedJumpThree: common.Numeric, // #10099
      RedJumpFour: common.Numeric, // #10111
      GreenJumpOne: common.Numeric, // #10123
      GreenJumpTwo: common.Numeric, // #10135
      GreenJumpThree: common.Numeric, // #10147
      GreenJumpFour: common.Numeric, // #10159
      BlueJumpOne: common.Numeric, // #10171
      BlueJumpTwo: common.Numeric, // #10183
      BlueJumpThree: common.Numeric, // #10195
      BlueJumpFour: common.Numeric, // #10207
      CompensateValue: common.Numeric, // #10219
      MinWidth: common.Int32, // #10231
      OEHiLevel: common.Int32, // #10243
      OELoLevel: common.Int32, // #10255
      ClockPhase: common.Int32, // #10267
      ShadowZone: common.Int32, // #10279
      ShadowZeroVal0: common.Int32, // #10291
      ShadowZeroVal1: common.Int32, // #10303
      ShadowZeroVal2: common.Int32, // #10315
      RowShadow: common.Int32, // #10327
      LineCharge: common.Int32, // #10339
      ShadowThree: common.Int32, // #10351
      ErrorBegin: common.Int32, // #10363
      IsNewPcbVersion: common.Bool, // #10375
      ModeValue: common.Int32, // #10399
      IsLineShadowOK: common.Bool, // #10411
      IsRowSwitch: common.Bool, // #10423
      SelectRowSwitch: common.Int32, // #10435
      Select32Port: common.Int32, // #10447
      FirstLineRed: common.Int32, // #10459
      FirstLineGreen: common.Int32, // #10471
      FirstLineBlue: common.Int32, // #10483
      CurrentRed: common.Int32, // #10495
      CurrentGreen: common.Int32, // #10507
      CurrentBlue: common.Int32, // #10519
      RDataPhase: common.Int32, // #10531
      GDataPhase: common.Int32, // #10543
      BDataPhase: common.Int32, // #10555
      HighFrequenceStatus: common.Int32, // #10567
      Mode9739: common.Int32, // #10579
      PassThroughMode: common.Int32, // #10591
      FixValue: common.Int32, // #10603
      ROScale: common.Numeric, // #10615
      ColEliminateUpPointOne: common.Int32, // #10627
      ColEliminateUpPointTwo: common.Int32, // #10639
      ColEliminateUpPointThree: common.Int32, // #10651
      ColUpVoltageOne: common.Int32, // #10663
      ColUpVoltageTwo: common.Int32, // #10675
      ColUpVoltageThree: common.Int32, // #10687
      CurrentThresholdVoltateOne: common.Int32, // #10699
      CurrentThresholdVoltateTwo: common.Int32, // #10711
      CurrentThresholdVoltateThree: common.Int32, // #10723
      ColUpDriveOne: common.Int32, // #10735
      ColUpDriveTwo: common.Int32, // #10747
      ColUpDriveThree: common.Int32, // #10759
      ModePinControlOne: common.Int32, // #10771
      ModePinControlTwo: common.Int32, // #10783
      ModePinControlThree: common.Int32, // #10795
      RowEliminateModeOne: common.Int32, // #10807
      RowEliminateModeTwo: common.Int32, // #10819
      RowEliminateModeThree: common.Int32, // #10831
      RowDownVoltagePointOne: common.Int32, // #10843
      RowDownVoltagePointTwo: common.Int32, // #10855
      RowDownVoltagePointThree: common.Int32, // #10867
      RowDownVoltageClampPointOne: common.Int32, // #10879
      RowDownVoltageClampPointTwo: common.Int32, // #10891
      RowDownVoltageClampPointThree: common.Int32, // #10903
      StartColorOne: common.Int32, // #10915
      StartColorTwo: common.Int32, // #10927
      StartColorThree: common.Int32, // #10939
      StartColorFour: common.Int32, // #10951
      StartScanOne: common.Int32, // #10963
      StartScanTwo: common.Int32, // #10975
      StartScanThree: common.Int32, // #10987
      StartScanFour: common.Int32, // #10999
      DutyRation: common.Int32, // #11023
      RowMergeMode: common.Int32, // #11035
      BankPreset: common.Int32, // #11071
      RowBankVoltageRed: common.Int32, // #11083
      RowBankVoltageGreen: common.Int32, // #11095
      RowBankVoltageBlue: common.Int32, // #11107
      BackMode: common.Int32, // #11119
      LineClockPhase: common.Int32, // #11131
      LineDutyCycle: common.Int32, // #11155
      LineOutPutDalay: common.Int32, // #11167
      TotalNumber: common.Int32, // #11179
      RowJiangPing: common.Int32, // #11191
      CurFlashIndex: common.Int32, // #11203
      CurFlashTotal: common.Int32, // #11215
      CurLeakageIndex: common.Int32, // #11227
      CurLeakageTotal: common.Int32, // #11239
      CurGrayIndex: common.Int32, // #11251
      CurGrayTotal: common.Int32, // #11263
      Value3D: common.Int32,
    }),
  ],
  'LS9929Data',
);
export interface LS9929Data extends t.TypeOf<typeof LS9929Data> {}
