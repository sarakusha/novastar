import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9930Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:16785
 */
export const LS9930Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #17132
      SubFrameNum: common.Int32_3, // #17168
      FriedFreuquance: common.Int32_60, // #17192
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #17228
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #17252
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #17276
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #17396
      GammaValue: common.Numeric_28, // #17751
      ModeList: common.XMLArray(t.string, 'string'), // #18375
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #18411
      BankPresetList: common.XMLArray(t.string, 'string'), // #18423
      BankPresetStr: common.string_empty, // #18507
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #18627
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #17060
      PmData: common.Base64, // #17072
      DmFirstData: common.Base64, // #17084
      DmSecondData: common.Base64, // #17096
      DmThridData: common.Base64, // #17108
      LS9930OEData: common.Base64, // #17144
      Factor: common.Int32, // #17156
      FrequenceDivsion: common.Int32, // #17180
      SystemClock: common.Int32, // #17204
      ShiftClock: common.Numeric, // #17216
      StarRefreshRate: common.Int32, // #17240
      MaxRefreshRate: common.Int32, // #17264
      HighNumber: common.Int32, // #17288
      PositiveScan: common.Int32, // #17300
      NegetiveScan: common.Int32, // #17312
      BrightnessEfficiency: common.Int32, // #17324
      ShiftLenth: common.Int32, // #17336
      ScanType: common.Int32, // #17348
      GammaStartValue: common.Int32, // #17360
      GammaMaxValue: common.Int32, // #17372
      GammaShift: common.Int32, // #17384
      GameTable: common.Base64, // #17408
      ContrastValue: common.Int32, // #17427
      MaxBrightness: common.Int32, // #17439
      RedJumpOne: common.Numeric, // #17451
      RedJumpTwo: common.Numeric, // #17463
      RedJumpThree: common.Numeric, // #17475
      RedJumpFour: common.Numeric, // #17487
      GreenJumpOne: common.Numeric, // #17499
      GreenJumpTwo: common.Numeric, // #17511
      GreenJumpThree: common.Numeric, // #17523
      GreenJumpFour: common.Numeric, // #17535
      BlueJumpOne: common.Numeric, // #17547
      BlueJumpTwo: common.Numeric, // #17559
      BlueJumpThree: common.Numeric, // #17571
      BlueJumpFour: common.Numeric, // #17583
      CompensateValue: common.Numeric, // #17595
      MinWidth: common.Int32, // #17607
      OEHiLevel: common.Int32, // #17619
      OELoLevel: common.Int32, // #17631
      ClockPhase: common.Int32, // #17643
      ShadowZone: common.Int32, // #17655
      ShadowZeroVal0: common.Int32, // #17667
      ShadowZeroVal1: common.Int32, // #17679
      ShadowZeroVal2: common.Int32, // #17691
      RowShadow: common.Int32, // #17703
      LineCharge: common.Int32, // #17715
      ShadowThree: common.Int32, // #17727
      ErrorBegin: common.Int32, // #17739
      ModeValue: common.Int32, // #17763
      IsLineShadowOK: common.Bool, // #17775
      IsRowSwitch: common.Bool, // #17787
      SelectRowSwitch: common.Int32, // #17799
      Select32Port: common.Int32, // #17811
      FirstLineRed: common.Int32, // #17823
      FirstLineGreen: common.Int32, // #17835
      FirstLineBlue: common.Int32, // #17847
      CurrentRed: common.Int32, // #17859
      CurrentGreen: common.Int32, // #17871
      CurrentBlue: common.Int32, // #17883
      RDataPhase: common.Int32, // #17895
      GDataPhase: common.Int32, // #17907
      BDataPhase: common.Int32, // #17919
      HighFrequenceStatus: common.Int32, // #17931
      Mode9739: common.Int32, // #17943
      PassThroughMode: common.Int32, // #17955
      FixValue: common.Int32, // #17967
      ROScale: common.Numeric, // #17979
      ColEliminateUpPointOne: common.Int32, // #17991
      ColEliminateUpPointTwo: common.Int32, // #18003
      ColEliminateUpPointThree: common.Int32, // #18015
      ColUpVoltageOne: common.Int32, // #18027
      ColUpVoltageTwo: common.Int32, // #18039
      ColUpVoltageThree: common.Int32, // #18051
      CurrentThresholdVoltateOne: common.Int32, // #18063
      CurrentThresholdVoltateTwo: common.Int32, // #18075
      CurrentThresholdVoltateThree: common.Int32, // #18087
      ColUpDriveOne: common.Int32, // #18099
      ColUpDriveTwo: common.Int32, // #18111
      ColUpDriveThree: common.Int32, // #18123
      ModePinControlOne: common.Int32, // #18135
      ModePinControlTwo: common.Int32, // #18147
      ModePinControlThree: common.Int32, // #18159
      RowEliminateModeOne: common.Int32, // #18171
      RowEliminateModeTwo: common.Int32, // #18183
      RowEliminateModeThree: common.Int32, // #18195
      RowDownVoltagePointOne: common.Int32, // #18207
      RowDownVoltagePointTwo: common.Int32, // #18219
      RowDownVoltagePointThree: common.Int32, // #18231
      RowDownVoltageClampPointOne: common.Int32, // #18243
      RowDownVoltageClampPointTwo: common.Int32, // #18255
      RowDownVoltageClampPointThree: common.Int32, // #18267
      StartColorOne: common.Int32, // #18279
      StartColorTwo: common.Int32, // #18291
      StartColorThree: common.Int32, // #18303
      StartColorFour: common.Int32, // #18315
      StartScanOne: common.Int32, // #18327
      StartScanTwo: common.Int32, // #18339
      StartScanThree: common.Int32, // #18351
      StartScanFour: common.Int32, // #18363
      DutyRation: common.Int32, // #18387
      RowMergeMode: common.Int32, // #18399
      BankPreset: common.Int32, // #18435
      RowBankVoltageRed: common.Int32, // #18447
      RowBankVoltageGreen: common.Int32, // #18459
      RowBankVoltageBlue: common.Int32, // #18471
      BackMode: common.Int32, // #18483
      LineClockPhase: common.Int32, // #18495
      LineDutyCycle: common.Int32, // #18519
      LineOutPutDalay: common.Int32, // #18531
      TotalNumber: common.Int32, // #18543
      RowJiangPing: common.Int32, // #18555
      IsLowPower: common.Bool, // #18567
      CurLeakageIndex: common.Int32, // #18579
      CurLeakageTotal: common.Int32, // #18591
      CurGrayIndex: common.Int32, // #18603
      CurGrayTotal: common.Int32, // #18615
      Value3D: common.Int32, // #18639
      IsSimplyfy: common.Bool, // #18651
      CurFlashIndex: common.Int32, // #18663
      CurFlashTotal: common.Int32,
    }),
  ],
  'LS9930Data',
);
export interface LS9930Data extends t.TypeOf<typeof LS9930Data> {}
