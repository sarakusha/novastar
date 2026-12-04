import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9919Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:21081
 */
export const LS9919Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #21390
      SubFrameNum: common.Int32_3, // #21426
      FriedFreuquance: common.Int32_60, // #21450
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #21486
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #21510
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #21534
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #22002
      ModeList: common.XMLArray(t.string, 'string'), // #22518
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #22614
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'),
    }),
    t.partial({
      RGBSQ: common.Int32, // #21318
      PmData: common.Base64, // #21330
      DmFirstData: common.Base64, // #21342
      DmSecondData: common.Base64, // #21354
      DmThridData: common.Base64, // #21366
      LS9919OEData: common.Base64, // #21402
      Factor: common.Int32, // #21414
      FrequenceDivsion: common.Int32, // #21438
      SystemClock: common.Int32, // #21462
      ShiftClock: common.Numeric, // #21474
      StarRefreshRate: common.Int32, // #21498
      MaxRefreshRate: common.Int32, // #21522
      HighNumber: common.Int32, // #21546
      PositiveScan: common.Int32, // #21558
      NegetiveScan: common.Int32, // #21570
      BrightnessEfficiency: common.Int32, // #21582
      ShiftLenth: common.Int32, // #21594
      ScanType: common.Int32, // #21606
      GammaStartValue: common.Int32, // #21618
      GammaMaxValue: common.Int32, // #21630
      GammaShift: common.Int32, // #21642
      GameTable: common.Base64, // #21654
      ContrastValue: common.Int32, // #21666
      MaxBrightness: common.Int32, // #21678
      RedJumpOne: common.Numeric, // #21690
      RedJumpTwo: common.Numeric, // #21702
      RedJumpThree: common.Numeric, // #21714
      RedJumpFour: common.Numeric, // #21726
      GreenJumpOne: common.Numeric, // #21738
      GreenJumpTwo: common.Numeric, // #21750
      GreenJumpThree: common.Numeric, // #21762
      GreenJumpFour: common.Numeric, // #21774
      BlueJumpOne: common.Numeric, // #21786
      BlueJumpTwo: common.Numeric, // #21798
      BlueJumpThree: common.Numeric, // #21810
      BlueJumpFour: common.Numeric, // #21822
      CompensateValue: common.Numeric, // #21834
      MinWidth: common.Int32, // #21846
      OEHiLevel: common.Int32, // #21858
      OELoLevel: common.Int32, // #21870
      ClockPhase: common.Int32, // #21882
      ShadowZone: common.Int32, // #21894
      ShadowZeroVal0: common.Int32, // #21906
      ShadowZeroVal1: common.Int32, // #21918
      ShadowZeroVal2: common.Int32, // #21930
      RowShadow: common.Int32, // #21942
      LineCharge: common.Int32, // #21954
      ShadowThree: common.Int32, // #21966
      ErrorBegin: common.Int32, // #21978
      IsNewPcbVersion: common.Bool, // #21990
      ModeValue: common.Int32, // #22014
      IsLineShadowOK: common.Bool, // #22026
      IsRowSwitch: common.Bool, // #22038
      SelectRowSwitch: common.Int32, // #22050
      Select32Port: common.Int32, // #22062
      FirstLineRed: common.Int32, // #22074
      FirstLineGreen: common.Int32, // #22086
      FirstLineBlue: common.Int32, // #22098
      CurrentRed: common.Int32, // #22110
      CurrentGreen: common.Int32, // #22122
      CurrentBlue: common.Int32, // #22134
      RDataPhase: common.Int32, // #22146
      GDataPhase: common.Int32, // #22158
      BDataPhase: common.Int32, // #22170
      HighFrequenceStatus: common.Int32, // #22182
      Mode9739: common.Int32, // #22194
      PassThroughMode: common.Int32, // #22206
      FixValue: common.Int32, // #22218
      ROScale: common.Numeric, // #22230
      ColUpVoltageOne: common.Int32, // #22242
      ColUpVoltageTwo: common.Int32, // #22254
      ColUpVoltageThree: common.Int32, // #22266
      CurrentThresholdVoltateOne: common.Int32, // #22278
      CurrentThresholdVoltateTwo: common.Int32, // #22290
      CurrentThresholdVoltateThree: common.Int32, // #22302
      RowEliminateModeOne: common.Int32, // #22314
      RowEliminateModeTwo: common.Int32, // #22326
      RowEliminateModeThree: common.Int32, // #22338
      RowDownVoltagePointOne: common.Int32, // #22350
      RowDownVoltagePointTwo: common.Int32, // #22362
      RowDownVoltagePointThree: common.Int32, // #22374
      RowDownVoltageClampPointOne: common.Int32, // #22386
      RowDownVoltageClampPointTwo: common.Int32, // #22398
      RowDownVoltageClampPointThree: common.Int32, // #22410
      StartColorOne: common.Int32, // #22422
      StartColorTwo: common.Int32, // #22434
      StartColorThree: common.Int32, // #22446
      StartColorFour: common.Int32, // #22458
      StartScanOne: common.Int32, // #22470
      StartScanTwo: common.Int32, // #22482
      StartScanThree: common.Int32, // #22494
      StartScanFour: common.Int32, // #22506
      DutyRation: common.Int32, // #22530
      RowMergeMode: common.Int32, // #22542
      RowBankVoltageRed: common.Int32, // #22554
      RowBankVoltageGreen: common.Int32, // #22566
      RowBankVoltageBlue: common.Int32, // #22578
      BackMode: common.Int32, // #22590
      LineClockPhase: common.Int32, // #22602
      LineDutyCycle: common.Int32, // #22626
      LineOutPutDalay: common.Int32, // #22638
      TotalNumber: common.Int32, // #22650
      RowJiangPing: common.Int32, // #22662
      ROpenDetection: common.Int32, // #22674
      GOpenDetection: common.Int32, // #22686
      BOpenDetection: common.Int32,
    }),
  ],
  'LS9919Data',
);
export interface LS9919Data extends t.TypeOf<typeof LS9919Data> {}
