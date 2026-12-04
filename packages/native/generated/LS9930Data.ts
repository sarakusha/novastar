import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9930Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:17108
 */
export const LS9930Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #17455
      SubFrameNum: common.Int32_3, // #17491
      FriedFreuquance: common.Int32_60, // #17515
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #17551
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #17575
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #17599
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #17719
      GammaValue: common.Numeric_28, // #18074
      ModeList: common.XMLArray(t.string, 'string'), // #18698
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #18734
      BankPresetList: common.XMLArray(t.string, 'string'), // #18746
      BankPresetStr: common.string_empty, // #18830
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #18950
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #17383
      PmData: common.Base64, // #17395
      DmFirstData: common.Base64, // #17407
      DmSecondData: common.Base64, // #17419
      DmThridData: common.Base64, // #17431
      LS9930OEData: common.Base64, // #17467
      Factor: common.Int32, // #17479
      FrequenceDivsion: common.Int32, // #17503
      SystemClock: common.Int32, // #17527
      ShiftClock: common.Numeric, // #17539
      StarRefreshRate: common.Int32, // #17563
      MaxRefreshRate: common.Int32, // #17587
      HighNumber: common.Int32, // #17611
      PositiveScan: common.Int32, // #17623
      NegetiveScan: common.Int32, // #17635
      BrightnessEfficiency: common.Int32, // #17647
      ShiftLenth: common.Int32, // #17659
      ScanType: common.Int32, // #17671
      GammaStartValue: common.Int32, // #17683
      GammaMaxValue: common.Int32, // #17695
      GammaShift: common.Int32, // #17707
      GameTable: common.Base64, // #17731
      ContrastValue: common.Int32, // #17750
      MaxBrightness: common.Int32, // #17762
      RedJumpOne: common.Numeric, // #17774
      RedJumpTwo: common.Numeric, // #17786
      RedJumpThree: common.Numeric, // #17798
      RedJumpFour: common.Numeric, // #17810
      GreenJumpOne: common.Numeric, // #17822
      GreenJumpTwo: common.Numeric, // #17834
      GreenJumpThree: common.Numeric, // #17846
      GreenJumpFour: common.Numeric, // #17858
      BlueJumpOne: common.Numeric, // #17870
      BlueJumpTwo: common.Numeric, // #17882
      BlueJumpThree: common.Numeric, // #17894
      BlueJumpFour: common.Numeric, // #17906
      CompensateValue: common.Numeric, // #17918
      MinWidth: common.Int32, // #17930
      OEHiLevel: common.Int32, // #17942
      OELoLevel: common.Int32, // #17954
      ClockPhase: common.Int32, // #17966
      ShadowZone: common.Int32, // #17978
      ShadowZeroVal0: common.Int32, // #17990
      ShadowZeroVal1: common.Int32, // #18002
      ShadowZeroVal2: common.Int32, // #18014
      RowShadow: common.Int32, // #18026
      LineCharge: common.Int32, // #18038
      ShadowThree: common.Int32, // #18050
      ErrorBegin: common.Int32, // #18062
      ModeValue: common.Int32, // #18086
      IsLineShadowOK: common.Bool, // #18098
      IsRowSwitch: common.Bool, // #18110
      SelectRowSwitch: common.Int32, // #18122
      Select32Port: common.Int32, // #18134
      FirstLineRed: common.Int32, // #18146
      FirstLineGreen: common.Int32, // #18158
      FirstLineBlue: common.Int32, // #18170
      CurrentRed: common.Int32, // #18182
      CurrentGreen: common.Int32, // #18194
      CurrentBlue: common.Int32, // #18206
      RDataPhase: common.Int32, // #18218
      GDataPhase: common.Int32, // #18230
      BDataPhase: common.Int32, // #18242
      HighFrequenceStatus: common.Int32, // #18254
      Mode9739: common.Int32, // #18266
      PassThroughMode: common.Int32, // #18278
      FixValue: common.Int32, // #18290
      ROScale: common.Numeric, // #18302
      ColEliminateUpPointOne: common.Int32, // #18314
      ColEliminateUpPointTwo: common.Int32, // #18326
      ColEliminateUpPointThree: common.Int32, // #18338
      ColUpVoltageOne: common.Int32, // #18350
      ColUpVoltageTwo: common.Int32, // #18362
      ColUpVoltageThree: common.Int32, // #18374
      CurrentThresholdVoltateOne: common.Int32, // #18386
      CurrentThresholdVoltateTwo: common.Int32, // #18398
      CurrentThresholdVoltateThree: common.Int32, // #18410
      ColUpDriveOne: common.Int32, // #18422
      ColUpDriveTwo: common.Int32, // #18434
      ColUpDriveThree: common.Int32, // #18446
      ModePinControlOne: common.Int32, // #18458
      ModePinControlTwo: common.Int32, // #18470
      ModePinControlThree: common.Int32, // #18482
      RowEliminateModeOne: common.Int32, // #18494
      RowEliminateModeTwo: common.Int32, // #18506
      RowEliminateModeThree: common.Int32, // #18518
      RowDownVoltagePointOne: common.Int32, // #18530
      RowDownVoltagePointTwo: common.Int32, // #18542
      RowDownVoltagePointThree: common.Int32, // #18554
      RowDownVoltageClampPointOne: common.Int32, // #18566
      RowDownVoltageClampPointTwo: common.Int32, // #18578
      RowDownVoltageClampPointThree: common.Int32, // #18590
      StartColorOne: common.Int32, // #18602
      StartColorTwo: common.Int32, // #18614
      StartColorThree: common.Int32, // #18626
      StartColorFour: common.Int32, // #18638
      StartScanOne: common.Int32, // #18650
      StartScanTwo: common.Int32, // #18662
      StartScanThree: common.Int32, // #18674
      StartScanFour: common.Int32, // #18686
      DutyRation: common.Int32, // #18710
      RowMergeMode: common.Int32, // #18722
      BankPreset: common.Int32, // #18758
      RowBankVoltageRed: common.Int32, // #18770
      RowBankVoltageGreen: common.Int32, // #18782
      RowBankVoltageBlue: common.Int32, // #18794
      BackMode: common.Int32, // #18806
      LineClockPhase: common.Int32, // #18818
      LineDutyCycle: common.Int32, // #18842
      LineOutPutDalay: common.Int32, // #18854
      TotalNumber: common.Int32, // #18866
      RowJiangPing: common.Int32, // #18878
      IsLowPower: common.Bool, // #18890
      CurLeakageIndex: common.Int32, // #18902
      CurLeakageTotal: common.Int32, // #18914
      CurGrayIndex: common.Int32, // #18926
      CurGrayTotal: common.Int32, // #18938
      Value3D: common.Int32, // #18962
      IsSimplyfy: common.Bool, // #18974
      CurFlashIndex: common.Int32, // #18986
      CurFlashTotal: common.Int32,
    }),
  ],
  'LS9930Data',
);
export interface LS9930Data extends t.TypeOf<typeof LS9930Data> {}
