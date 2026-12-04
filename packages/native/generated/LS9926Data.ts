import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9926Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:15043
 */
export const LS9926Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #15390
      SubFrameNum: common.Int32_3, // #15426
      FriedFreuquance: common.Int32_60, // #15450
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #15486
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #15510
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #15534
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #15654
      GammaValue: common.Numeric_28, // #16033
      ModeList: common.XMLArray(t.string, 'string'), // #16657
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #16693
      BankPresetList: common.XMLArray(t.string, 'string'), // #16705
      BankPresetStr: common.string_empty, // #16789
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #16921
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #15318
      PmData: common.Base64, // #15330
      DmFirstData: common.Base64, // #15342
      DmSecondData: common.Base64, // #15354
      DmThridData: common.Base64, // #15366
      LS9926OEData: common.Base64, // #15402
      Factor: common.Int32, // #15414
      FrequenceDivsion: common.Int32, // #15438
      SystemClock: common.Int32, // #15462
      ShiftClock: common.Numeric, // #15474
      StarRefreshRate: common.Int32, // #15498
      MaxRefreshRate: common.Int32, // #15522
      HighNumber: common.Int32, // #15546
      PositiveScan: common.Int32, // #15558
      NegetiveScan: common.Int32, // #15570
      BrightnessEfficiency: common.Int32, // #15582
      ShiftLenth: common.Int32, // #15594
      ScanType: common.Int32, // #15606
      GammaStartValue: common.Int32, // #15618
      GammaMaxValue: common.Int32, // #15630
      GammaShift: common.Int32, // #15642
      GameTable: common.Base64, // #15666
      ContrastValue: common.Int32, // #15685
      MaxBrightness: common.Int32, // #15697
      IsSimplyfy: common.Bool, // #15709
      RedJumpOne: common.Numeric, // #15721
      RedJumpTwo: common.Numeric, // #15733
      RedJumpThree: common.Numeric, // #15745
      RedJumpFour: common.Numeric, // #15757
      GreenJumpOne: common.Numeric, // #15769
      GreenJumpTwo: common.Numeric, // #15781
      GreenJumpThree: common.Numeric, // #15793
      GreenJumpFour: common.Numeric, // #15805
      BlueJumpOne: common.Numeric, // #15817
      BlueJumpTwo: common.Numeric, // #15829
      BlueJumpThree: common.Numeric, // #15841
      BlueJumpFour: common.Numeric, // #15853
      CompensateValue: common.Numeric, // #15865
      MinWidth: common.Int32, // #15877
      OEHiLevel: common.Int32, // #15889
      OELoLevel: common.Int32, // #15901
      ClockPhase: common.Int32, // #15913
      ShadowZone: common.Int32, // #15925
      ShadowZeroVal0: common.Int32, // #15937
      ShadowZeroVal1: common.Int32, // #15949
      ShadowZeroVal2: common.Int32, // #15961
      RowShadow: common.Int32, // #15973
      LineCharge: common.Int32, // #15985
      ShadowThree: common.Int32, // #15997
      ErrorBegin: common.Int32, // #16009
      IsNewPcbVersion: common.Bool, // #16021
      ModeValue: common.Int32, // #16045
      IsLineShadowOK: common.Bool, // #16057
      IsRowSwitch: common.Bool, // #16069
      SelectRowSwitch: common.Int32, // #16081
      Select32Port: common.Int32, // #16093
      FirstLineRed: common.Int32, // #16105
      FirstLineGreen: common.Int32, // #16117
      FirstLineBlue: common.Int32, // #16129
      CurrentRed: common.Int32, // #16141
      CurrentGreen: common.Int32, // #16153
      CurrentBlue: common.Int32, // #16165
      RDataPhase: common.Int32, // #16177
      GDataPhase: common.Int32, // #16189
      BDataPhase: common.Int32, // #16201
      HighFrequenceStatus: common.Int32, // #16213
      Mode9739: common.Int32, // #16225
      PassThroughMode: common.Int32, // #16237
      FixValue: common.Int32, // #16249
      ROScale: common.Numeric, // #16261
      ColEliminateUpPointOne: common.Int32, // #16273
      ColEliminateUpPointTwo: common.Int32, // #16285
      ColEliminateUpPointThree: common.Int32, // #16297
      ColUpVoltageOne: common.Int32, // #16309
      ColUpVoltageTwo: common.Int32, // #16321
      ColUpVoltageThree: common.Int32, // #16333
      CurrentThresholdVoltateOne: common.Int32, // #16345
      CurrentThresholdVoltateTwo: common.Int32, // #16357
      CurrentThresholdVoltateThree: common.Int32, // #16369
      ColUpDriveOne: common.Int32, // #16381
      ColUpDriveTwo: common.Int32, // #16393
      ColUpDriveThree: common.Int32, // #16405
      ModePinControlOne: common.Int32, // #16417
      ModePinControlTwo: common.Int32, // #16429
      ModePinControlThree: common.Int32, // #16441
      RowEliminateModeOne: common.Int32, // #16453
      RowEliminateModeTwo: common.Int32, // #16465
      RowEliminateModeThree: common.Int32, // #16477
      RowDownVoltagePointOne: common.Int32, // #16489
      RowDownVoltagePointTwo: common.Int32, // #16501
      RowDownVoltagePointThree: common.Int32, // #16513
      RowDownVoltageClampPointOne: common.Int32, // #16525
      RowDownVoltageClampPointTwo: common.Int32, // #16537
      RowDownVoltageClampPointThree: common.Int32, // #16549
      StartColorOne: common.Int32, // #16561
      StartColorTwo: common.Int32, // #16573
      StartColorThree: common.Int32, // #16585
      StartColorFour: common.Int32, // #16597
      StartScanOne: common.Int32, // #16609
      StartScanTwo: common.Int32, // #16621
      StartScanThree: common.Int32, // #16633
      StartScanFour: common.Int32, // #16645
      DutyRation: common.Int32, // #16669
      RowMergeMode: common.Int32, // #16681
      BankPreset: common.Int32, // #16717
      RowBankVoltageRed: common.Int32, // #16729
      RowBankVoltageGreen: common.Int32, // #16741
      RowBankVoltageBlue: common.Int32, // #16753
      BackMode: common.Int32, // #16765
      LineClockPhase: common.Int32, // #16777
      LineDutyCycle: common.Int32, // #16801
      LineOutPutDalay: common.Int32, // #16813
      TotalNumber: common.Int32, // #16825
      RowJiangPing: common.Int32, // #16837
      CurFlashIndex: common.Int32, // #16849
      CurFlashTotal: common.Int32, // #16861
      CurLeakageIndex: common.Int32, // #16873
      CurLeakageTotal: common.Int32, // #16885
      CurGrayIndex: common.Int32, // #16897
      CurGrayTotal: common.Int32, // #16909
      Value3D: common.Int32,
    }),
  ],
  'LS9926Data',
);
export interface LS9926Data extends t.TypeOf<typeof LS9926Data> {}
