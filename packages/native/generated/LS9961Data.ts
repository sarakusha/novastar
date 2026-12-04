import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9961Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:24627
 */
export const LS9961Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #24966
      SubFrameNum: common.Int32_3, // #25002
      FriedFreuquance: common.Int32_60, // #25026
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #25062
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #25086
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #25110
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #25278
      ConnnectUnitCount: common.Int32_1, // #25302
      ICNumberOrder: common.string_empty, // #25614
      ModeList: common.XMLArray(t.string, 'string'), // #26238
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #26274
      BankPresetList: common.XMLArray(t.string, 'string'), // #26286
      BankPresetStr: common.string_empty, // #26370
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #26442
      Value3DMax: common.Int32_4559,
    }),
    t.partial({
      RGBSQ: common.Int32, // #24894
      PmData: common.Base64, // #24906
      DmFirstData: common.Base64, // #24918
      DmSecondData: common.Base64, // #24930
      DmThridData: common.Base64, // #24942
      LS9961OEData: common.Base64, // #24978
      Factor: common.Int32, // #24990
      FrequenceDivsion: common.Int32, // #25014
      SystemClock: common.Int32, // #25038
      ShiftClock: common.Numeric, // #25050
      StarRefreshRate: common.Int32, // #25074
      MaxRefreshRate: common.Int32, // #25098
      HighNumber: common.Int32, // #25122
      PositiveScan: common.Int32, // #25134
      NegetiveScan: common.Int32, // #25146
      BrightnessEfficiency: common.Int32, // #25158
      ShiftLenth: common.Int32, // #25170
      ScanType: common.Int32, // #25182
      GammaStartValue: common.Int32, // #25194
      GammaMaxValue: common.Int32, // #25206
      GammaShift: common.Int32, // #25218
      GameTable: common.Base64, // #25230
      ContrastValue: common.Int32, // #25242
      MaxBrightness: common.Int32, // #25254
      IsSimplyfy: common.Bool, // #25266
      ErrorBegin: common.Int32, // #25290
      UnitIcCount: common.Int32, // #25314
      RedJumpOne: common.Numeric, // #25326
      RedJumpTwo: common.Numeric, // #25338
      RedJumpThree: common.Numeric, // #25350
      RedJumpFour: common.Numeric, // #25362
      GreenJumpOne: common.Numeric, // #25374
      GreenJumpTwo: common.Numeric, // #25386
      GreenJumpThree: common.Numeric, // #25398
      GreenJumpFour: common.Numeric, // #25410
      BlueJumpOne: common.Numeric, // #25422
      BlueJumpTwo: common.Numeric, // #25434
      BlueJumpThree: common.Numeric, // #25446
      BlueJumpFour: common.Numeric, // #25458
      CompensateValue: common.Numeric, // #25470
      MinWidth: common.Int32, // #25482
      OEHiLevel: common.Int32, // #25494
      OELoLevel: common.Int32, // #25506
      ClockPhase: common.Int32, // #25518
      ShadowZone: common.Int32, // #25530
      ShadowZeroVal0: common.Int32, // #25542
      ShadowZeroVal1: common.Int32, // #25554
      ShadowZeroVal2: common.Int32, // #25566
      RowShadow: common.Int32, // #25578
      LineCharge: common.Int32, // #25590
      ShadowThree: common.Int32, // #25602
      ModeValue: common.Int32, // #25626
      IsLineShadowOK: common.Bool, // #25638
      IsRowSwitch: common.Bool, // #25650
      SelectRowSwitch: common.Int32, // #25662
      Select32Port: common.Int32, // #25674
      FirstLineRed: common.Int32, // #25686
      FirstLineGreen: common.Int32, // #25698
      FirstLineBlue: common.Int32, // #25710
      CurrentRed: common.Int32, // #25722
      CurrentGreen: common.Int32, // #25734
      CurrentBlue: common.Int32, // #25746
      RDataPhase: common.Int32, // #25758
      GDataPhase: common.Int32, // #25770
      BDataPhase: common.Int32, // #25782
      HighFrequenceStatus: common.Int32, // #25794
      Mode9739: common.Int32, // #25806
      PassThroughMode: common.Int32, // #25818
      FixValue: common.Int32, // #25830
      ROScale: common.Numeric, // #25842
      ColEliminateUpPointOne: common.Int32, // #25854
      ColEliminateUpPointTwo: common.Int32, // #25866
      ColEliminateUpPointThree: common.Int32, // #25878
      ColUpVoltageOne: common.Int32, // #25890
      ColUpVoltageTwo: common.Int32, // #25902
      ColUpVoltageThree: common.Int32, // #25914
      CurrentThresholdVoltateOne: common.Int32, // #25926
      CurrentThresholdVoltateTwo: common.Int32, // #25938
      CurrentThresholdVoltateThree: common.Int32, // #25950
      ColUpDriveOne: common.Int32, // #25962
      ColUpDriveTwo: common.Int32, // #25974
      ColUpDriveThree: common.Int32, // #25986
      ModePinControlOne: common.Int32, // #25998
      ModePinControlTwo: common.Int32, // #26010
      ModePinControlThree: common.Int32, // #26022
      RowEliminateModeOne: common.Int32, // #26034
      RowEliminateModeTwo: common.Int32, // #26046
      RowEliminateModeThree: common.Int32, // #26058
      RowDownVoltagePointOne: common.Int32, // #26070
      RowDownVoltagePointTwo: common.Int32, // #26082
      RowDownVoltagePointThree: common.Int32, // #26094
      RowDownVoltageClampPointOne: common.Int32, // #26106
      RowDownVoltageClampPointTwo: common.Int32, // #26118
      RowDownVoltageClampPointThree: common.Int32, // #26130
      StartColorOne: common.Int32, // #26142
      StartColorTwo: common.Int32, // #26154
      StartColorThree: common.Int32, // #26166
      StartColorFour: common.Int32, // #26178
      StartScanOne: common.Int32, // #26190
      StartScanTwo: common.Int32, // #26202
      StartScanThree: common.Int32, // #26214
      StartScanFour: common.Int32, // #26226
      DutyRation: common.Int32, // #26250
      RowMergeMode: common.Int32, // #26262
      BankPreset: common.Int32, // #26298
      RowBankVoltageRed: common.Int32, // #26310
      RowBankVoltageGreen: common.Int32, // #26322
      RowBankVoltageBlue: common.Int32, // #26334
      BackMode: common.Int32, // #26346
      LineClockPhase: common.Int32, // #26358
      LineDutyCycle: common.Int32, // #26382
      LineOutPutDalay: common.Int32, // #26394
      TotalNumber: common.Int32, // #26406
      RowJiangPing: common.Int32, // #26418
      IsLowPower: common.Bool, // #26430
      Value3D: common.Int32,
    }),
  ],
  'LS9961Data',
);
export interface LS9961Data extends t.TypeOf<typeof LS9961Data> {}
