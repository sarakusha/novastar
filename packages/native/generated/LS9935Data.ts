import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9935Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:12424
 */
export const LS9935Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #12803
      SubFrameNum: common.Int32_3, // #12839
      FriedFreuquance: common.Int32_60, // #12863
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #12899
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #12923
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #12947
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #13067
      GammaValue: common.Numeric_28, // #13482
      ModeList: common.XMLArray(t.string, 'string'), // #14106
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #14142
      BankPresetList: common.XMLArray(t.string, 'string'), // #14154
      BankPresetStr: common.string_empty, // #14238
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #14370
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #12731
      PmData: common.Base64, // #12743
      DmFirstData: common.Base64, // #12755
      DmSecondData: common.Base64, // #12767
      DmThridData: common.Base64, // #12779
      LS9935OEData: common.Base64, // #12815
      Factor: common.Int32, // #12827
      FrequenceDivsion: common.Int32, // #12851
      SystemClock: common.Int32, // #12875
      ShiftClock: common.Numeric, // #12887
      StarRefreshRate: common.Int32, // #12911
      MaxRefreshRate: common.Int32, // #12935
      HighNumber: common.Int32, // #12959
      PositiveScan: common.Int32, // #12971
      NegetiveScan: common.Int32, // #12983
      BrightnessEfficiency: common.Int32, // #12995
      ShiftLenth: common.Int32, // #13007
      ScanType: common.Int32, // #13019
      GammaStartValue: common.Int32, // #13031
      GammaMaxValue: common.Int32, // #13043
      GammaShift: common.Int32, // #13055
      GameTable: common.Base64, // #13079
      ContrastValue: common.Int32, // #13098
      MaxBrightness: common.Int32, // #13110
      IsSimplyfy: common.Bool, // #13122
      RedJumpOne: common.Numeric, // #13134
      RedJumpTwo: common.Numeric, // #13146
      RedJumpThree: common.Numeric, // #13158
      RedJumpFour: common.Numeric, // #13170
      GreenJumpOne: common.Numeric, // #13182
      GreenJumpTwo: common.Numeric, // #13194
      GreenJumpThree: common.Numeric, // #13206
      GreenJumpFour: common.Numeric, // #13218
      BlueJumpOne: common.Numeric, // #13230
      BlueJumpTwo: common.Numeric, // #13242
      BlueJumpThree: common.Numeric, // #13254
      BlueJumpFour: common.Numeric, // #13266
      RedCompsentionOne: common.Numeric, // #13278
      GreenCompsentionOne: common.Numeric, // #13290
      BlueCompsentionOne: common.Numeric, // #13302
      CompensateValue: common.Numeric, // #13314
      MinWidth: common.Int32, // #13326
      OEHiLevel: common.Int32, // #13338
      OELoLevel: common.Int32, // #13350
      ClockPhase: common.Int32, // #13362
      ShadowZone: common.Int32, // #13374
      ShadowZeroVal0: common.Int32, // #13386
      ShadowZeroVal1: common.Int32, // #13398
      ShadowZeroVal2: common.Int32, // #13410
      RowShadow: common.Int32, // #13422
      LineCharge: common.Int32, // #13434
      ShadowThree: common.Int32, // #13446
      ErrorBegin: common.Int32, // #13458
      IsNewPcbVersion: common.Bool, // #13470
      ModeValue: common.Int32, // #13494
      IsLineShadowOK: common.Bool, // #13506
      IsRowSwitch: common.Bool, // #13518
      SelectRowSwitch: common.Int32, // #13530
      Select32Port: common.Int32, // #13542
      FirstLineRed: common.Int32, // #13554
      FirstLineGreen: common.Int32, // #13566
      FirstLineBlue: common.Int32, // #13578
      CurrentRed: common.Int32, // #13590
      CurrentGreen: common.Int32, // #13602
      CurrentBlue: common.Int32, // #13614
      RDataPhase: common.Int32, // #13626
      GDataPhase: common.Int32, // #13638
      BDataPhase: common.Int32, // #13650
      HighFrequenceStatus: common.Int32, // #13662
      Mode9739: common.Int32, // #13674
      PassThroughMode: common.Int32, // #13686
      FixValue: common.Int32, // #13698
      ROScale: common.Numeric, // #13710
      ColEliminateUpPointOne: common.Int32, // #13722
      ColEliminateUpPointTwo: common.Int32, // #13734
      ColEliminateUpPointThree: common.Int32, // #13746
      ColUpVoltageOne: common.Int32, // #13758
      ColUpVoltageTwo: common.Int32, // #13770
      ColUpVoltageThree: common.Int32, // #13782
      CurrentThresholdVoltateOne: common.Int32, // #13794
      CurrentThresholdVoltateTwo: common.Int32, // #13806
      CurrentThresholdVoltateThree: common.Int32, // #13818
      ColUpDriveOne: common.Int32, // #13830
      ColUpDriveTwo: common.Int32, // #13842
      ColUpDriveThree: common.Int32, // #13854
      ModePinControlOne: common.Int32, // #13866
      ModePinControlTwo: common.Int32, // #13878
      ModePinControlThree: common.Int32, // #13890
      RowEliminateModeOne: common.Int32, // #13902
      RowEliminateModeTwo: common.Int32, // #13914
      RowEliminateModeThree: common.Int32, // #13926
      RowDownVoltagePointOne: common.Int32, // #13938
      RowDownVoltagePointTwo: common.Int32, // #13950
      RowDownVoltagePointThree: common.Int32, // #13962
      RowDownVoltageClampPointOne: common.Int32, // #13974
      RowDownVoltageClampPointTwo: common.Int32, // #13986
      RowDownVoltageClampPointThree: common.Int32, // #13998
      StartColorOne: common.Int32, // #14010
      StartColorTwo: common.Int32, // #14022
      StartColorThree: common.Int32, // #14034
      StartColorFour: common.Int32, // #14046
      StartScanOne: common.Int32, // #14058
      StartScanTwo: common.Int32, // #14070
      StartScanThree: common.Int32, // #14082
      StartScanFour: common.Int32, // #14094
      DutyRation: common.Int32, // #14118
      RowMergeMode: common.Int32, // #14130
      BankPreset: common.Int32, // #14166
      RowBankVoltageRed: common.Int32, // #14178
      RowBankVoltageGreen: common.Int32, // #14190
      RowBankVoltageBlue: common.Int32, // #14202
      BackMode: common.Int32, // #14214
      LineClockPhase: common.Int32, // #14226
      LineDutyCycle: common.Int32, // #14250
      LineOutPutDalay: common.Int32, // #14262
      TotalNumber: common.Int32, // #14274
      RowJiangPing: common.Int32, // #14286
      CurFlashIndex: common.Int32, // #14298
      CurFlashTotal: common.Int32, // #14310
      CurLeakageIndex: common.Int32, // #14322
      CurLeakageTotal: common.Int32, // #14334
      CurGrayIndex: common.Int32, // #14346
      CurGrayTotal: common.Int32, // #14358
      Value3D: common.Int32, // #14382
      RedOpenDetection: common.Int32, // #14394
      GreenOpenDetection: common.Int32, // #14406
      BlueOpenDetection: common.Int32, // #14418
      RedLowGrayFirstLine: common.Int32, // #14430
      GreenLowGrayFirstLine: common.Int32, // #14442
      BlueLowGrayFirstLine: common.Int32, // #14454
      RedPresentGain: common.Int32, // #14466
      GreenPresentGain: common.Int32, // #14478
      BluePresentGain: common.Int32, // #14490
      PreParamEnable: common.Bool, // #14502
      PreParamValue: common.Numeric, // #14514
      IsLowPower: common.Bool,
    }),
  ],
  'LS9935Data',
);
export interface LS9935Data extends t.TypeOf<typeof LS9935Data> {}
