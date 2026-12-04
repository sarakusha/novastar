import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipLS9903ExtendPropertyBase: t.Type<
  ChipLS9903ExtendPropertyBase,
  ChipLS9903ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RGBSQ: common.Int32_0, // #3430
      BitsNum: common.Int32_16, // #3432
      SubFrameNum: common.Int32_1, // #3434
      Factor: common.Int32_0, // #3436
      FrequenceDivsion: common.Int32_0, // #3438
      FriedFreuquance: common.Int32_60, // #3440
      SystemClock: common.Int32_0, // #3442
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #3444
      ShiftClock: common.Numeric_0, // #3446
      StarRefreshRate: common.Int32_0, // #3448
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3450
      MaxRefreshRate: common.Int32_0, // #3452
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3454
      HighNumber: common.Int32_0, // #3456
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #3458
      PositiveScan: common.Int32_0, // #3460
      NegetiveScan: common.Int32_0, // #3462
      BrightnessEfficiency: common.Int32_0, // #3464
      ShiftLenth: common.Int32_0, // #3466
      ScanType: common.Int32_0, // #3468
      GammaStartValue: common.Int32_0, // #3470
      GammaMaxValue: common.Int32_0, // #3472
      GammaShift: common.Int32_0, // #3476
      GammaValue: common.Numeric_28, // #3478
      ContrastValue: common.Int32_0, // #3497
      MaxBrightness: common.Int32_0, // #3501
      RedJumpOne: common.Numeric_0, // #3503
      RedJumpTwo: common.Numeric_0, // #3505
      RedJumpThree: common.Numeric_0, // #3507
      RedJumpFour: common.Numeric_0, // #3509
      GreenJumpOne: common.Numeric_0, // #3511
      GreenJumpTwo: common.Numeric_0, // #3513
      GreenJumpThree: common.Numeric_0, // #3515
      GreenJumpFour: common.Numeric_0, // #3517
      BlueJumpOne: common.Numeric_0, // #3519
      BlueJumpTwo: common.Numeric_0, // #3521
      BlueJumpThree: common.Numeric_0, // #3523
      BlueJumpFour: common.Numeric_0, // #3525
      RedCompsentionOne: common.Numeric_0, // #3527
      GreenCompsentionOne: common.Numeric_0, // #3529
      BlueCompsentionOne: common.Numeric_0, // #3531
      CompensateValue: common.Numeric_0, // #3533
      MinWidth: common.Int32_0, // #3535
      OEHiLevel: common.Int32_0, // #3537
      OELoLevel: common.Int32_0, // #3539
      ClockPhase: common.Int32_0, // #3541
      ShadowZone: common.Int32_0, // #3543
      ShadowZeroVal0: common.Int32_0, // #3545
      ShadowZeroVal1: common.Int32_0, // #3547
      ShadowZeroVal2: common.Int32_0, // #3549
      RowShadow: common.Int32_0, // #3551
      LineCharge: common.Int32_0, // #3553
      ShadowThree: common.Int32_0, // #3555
      ErrorBegin: common.Int32_0, // #3557
      IsNewPcbVersion: common.Bool_false, // #3559
      ModeValue: common.Int32_0, // #3561
      ModeList: common.XMLArray(t.string, 'string'), // #3563
      IsLineShadowOK: common.Bool_false, // #3565
      IsRowSwitch: common.Bool_false, // #3567
      SelectRowSwitch: common.Int32_0, // #3569
      Select32Port: common.Int32_0, // #3571
      FirstLineRed: common.Int32_0, // #3573
      FirstLineGreen: common.Int32_0, // #3575
      FirstLineBlue: common.Int32_0, // #3577
      CurrentRed: common.Int32_0, // #3579
      CurrentGreen: common.Int32_0, // #3581
      CurrentBlue: common.Int32_0, // #3583
      RDataPhase: common.Int32_0, // #3585
      GDataPhase: common.Int32_0, // #3587
      BDataPhase: common.Int32_0, // #3589
      HighFrequenceStatus: common.Int32_0, // #3591
      Mode9739: common.Int32_0, // #3593
      PassThroughMode: common.Int32_0, // #3595
      FixValue: common.Int32_0, // #3597
      ROScale: common.Numeric_0, // #3599
      ColEliminateUpPointOne: common.Int32_0, // #3601
      ColEliminateUpPointTwo: common.Int32_0, // #3603
      ColEliminateUpPointThree: common.Int32_0, // #3605
      ColUpVoltageOne: common.Int32_0, // #3607
      ColUpVoltageTwo: common.Int32_0, // #3609
      ColUpVoltageThree: common.Int32_0, // #3611
      CurrentThresholdVoltateOne: common.Int32_0, // #3613
      CurrentThresholdVoltateTwo: common.Int32_0, // #3615
      CurrentThresholdVoltateThree: common.Int32_0, // #3617
      ColUpDriveOne: common.Int32_0, // #3619
      ColUpDriveTwo: common.Int32_0, // #3621
      ColUpDriveThree: common.Int32_0, // #3623
      ModePinControlOne: common.Int32_0, // #3625
      ModePinControlTwo: common.Int32_0, // #3627
      ModePinControlThree: common.Int32_0, // #3629
      RowEliminateModeOne: common.Int32_0, // #3631
      RowEliminateModeTwo: common.Int32_0, // #3633
      RowEliminateModeThree: common.Int32_0, // #3635
      RowDownVoltagePointOne: common.Int32_0, // #3637
      RowDownVoltagePointTwo: common.Int32_0, // #3639
      RowDownVoltagePointThree: common.Int32_0, // #3641
      RowDownVoltageClampPointOne: common.Int32_0, // #3643
      RowDownVoltageClampPointTwo: common.Int32_0, // #3645
      RowDownVoltageClampPointThree: common.Int32_0, // #3647
      StartColorOne: common.Int32_0, // #3649
      StartColorTwo: common.Int32_0, // #3651
      StartColorThree: common.Int32_0, // #3653
      StartColorFour: common.Int32_0, // #3655
      StartScanOne: common.Int32_0, // #3657
      StartScanTwo: common.Int32_0, // #3659
      StartScanThree: common.Int32_0, // #3661
      StartScanFour: common.Int32_0, // #3663
      DutyRation: common.Int32_0, // #3665
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #3667
      RowMergeMode: common.Int32_0, // #3669
      BankPreset: common.Int32_0, // #3671
      BankPresetList: common.XMLArray(t.string, 'string'), // #3673
      BankPresetStr: common.string_empty, // #3675
      RowBankVoltageRed: common.Int32_0, // #3677
      RowBankVoltageGreen: common.Int32_0, // #3679
      RowBankVoltageBlue: common.Int32_0, // #3681
      BackMode: common.Int32_0, // #3683
      LineClockPhase: common.Int32_0, // #3685
      LineDutyCycle: common.Int32_0, // #3687
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #3689
      LineOutPutDalay: common.Int32_0, // #3691
      TotalNumber: common.Int32_0, // #3693
      RowJiangPing: common.Int32_0, // #3695
      CurFlashIndex: common.Int32_0, // #3697
      CurFlashTotal: common.Int32_0, // #3699
      CurLeakageIndex: common.Int32_0, // #3701
      CurLeakageTotal: common.Int32_0, // #3709
      Value3DMax: common.Int32_4559, // #3711
      RedOpenDetection: common.Int32_0, // #3713
      GreenOpenDetection: common.Int32_0, // #3715
      BlueOpenDetection: common.Int32_0, // #3717
      RedLowGrayFirstLine: common.Int32_0, // #3719
      GreenLowGrayFirstLine: common.Int32_0, // #3721
      BlueLowGrayFirstLine: common.Int32_0, // #3723
      RedPresentGain: common.Int32_0, // #3725
      GreenPresentGain: common.Int32_0, // #3727
      BluePresentGain: common.Int32_0, // #3729
      PreParamEnable: common.Bool_false, // #3731
      PreParamValue: common.Numeric_0, // #3733
      IsLowPower: common.Bool_false, // #3735
      GearCurrent: common.Int32_0,
    }),
    t.partial({
      PmData: new common.BufferFromBase64('PmData', 4096 /* IdentifierName */), // #3422
      DmFirstData: common.buffer_2048, // #3424
      DmSecondData: common.buffer_2048, // #3426
      DmThridData: common.buffer_2048, // #3428
      OEData: common.Base64, // #3474
      GameTable: new common.BufferFromBase64('GameTable', 1536 /* IdentifierName */), // #3499
      IsSimplyfy: common.Bool, // #3703
      CurGrayIndex: common.Int32, // #3705
      CurGrayTotal: common.Int32, // #3707
      Value3D: common.Int32, // #3737
      DoubleClk: common.Int32, // #3739
      IsUseNewModule: common.Bool, // #3751
      ChipLibVersion: common.UInt8, // #3753
      ReadPMDataLen: common.Int32, // #3755
      ReadPMDataRegisterAddr: common.UInt32,
    }),
  ],
  'ChipLS9903ExtendPropertyBase',
);
/**
 * Codec for {@link ChipLS9903ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9903.decompiled.cs:3385
 */
export const ChipLS9903ExtendProperty: t.Type<
  ChipLS9903ExtendProperty,
  ChipLS9903ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9903ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9903ExtendProperty') }),
  ],
  'ChipLS9903ExtendProperty',
);
export interface ChipLS9903ExtendPropertyBase extends ChipBaseExtendPropey {
  RGBSQ: number;
  PmData?: Uint8Array;
  DmFirstData?: Uint8Array;
  DmSecondData?: Uint8Array;
  DmThridData?: Uint8Array;
  OEData?: Uint8Array;
  BitsNum: number;
  SubFrameNum: number;
  Factor: number;
  FrequenceDivsion: number;
  FriedFreuquance: number;
  SystemClock: number;
  ShiftClockList: number[];
  ShiftClock: number;
  StarRefreshRate: number;
  StarRefreshRateList: number[];
  MaxRefreshRate: number;
  MaxRefreshRateList: number[];
  HighNumber: number;
  HighNumberList: number[];
  PositiveScan: number;
  NegetiveScan: number;
  BrightnessEfficiency: number;
  ShiftLenth: number;
  ScanType: number;
  GammaStartValue: number;
  GammaMaxValue: number;
  GammaShift: number;
  GameTable?: Uint8Array;
  GammaValue: number;
  ContrastValue: number;
  MaxBrightness: number;
  IsSimplyfy?: boolean;
  RedJumpOne: number;
  RedJumpTwo: number;
  RedJumpThree: number;
  RedJumpFour: number;
  GreenJumpOne: number;
  GreenJumpTwo: number;
  GreenJumpThree: number;
  GreenJumpFour: number;
  BlueJumpOne: number;
  BlueJumpTwo: number;
  BlueJumpThree: number;
  BlueJumpFour: number;
  RedCompsentionOne: number;
  GreenCompsentionOne: number;
  BlueCompsentionOne: number;
  CompensateValue: number;
  MinWidth: number;
  OEHiLevel: number;
  OELoLevel: number;
  ClockPhase: number;
  ShadowZone: number;
  ShadowZeroVal0: number;
  ShadowZeroVal1: number;
  ShadowZeroVal2: number;
  RowShadow: number;
  LineCharge: number;
  ShadowThree: number;
  ErrorBegin: number;
  IsNewPcbVersion: boolean;
  ModeValue: number;
  ModeList: string[];
  IsLineShadowOK: boolean;
  IsRowSwitch: boolean;
  SelectRowSwitch: number;
  Select32Port: number;
  FirstLineRed: number;
  FirstLineGreen: number;
  FirstLineBlue: number;
  CurrentRed: number;
  CurrentGreen: number;
  CurrentBlue: number;
  RDataPhase: number;
  GDataPhase: number;
  BDataPhase: number;
  HighFrequenceStatus: number;
  Mode9739: number;
  PassThroughMode: number;
  FixValue: number;
  ROScale: number;
  ColEliminateUpPointOne: number;
  ColEliminateUpPointTwo: number;
  ColEliminateUpPointThree: number;
  ColUpVoltageOne: number;
  ColUpVoltageTwo: number;
  ColUpVoltageThree: number;
  CurrentThresholdVoltateOne: number;
  CurrentThresholdVoltateTwo: number;
  CurrentThresholdVoltateThree: number;
  ColUpDriveOne: number;
  ColUpDriveTwo: number;
  ColUpDriveThree: number;
  ModePinControlOne: number;
  ModePinControlTwo: number;
  ModePinControlThree: number;
  RowEliminateModeOne: number;
  RowEliminateModeTwo: number;
  RowEliminateModeThree: number;
  RowDownVoltagePointOne: number;
  RowDownVoltagePointTwo: number;
  RowDownVoltagePointThree: number;
  RowDownVoltageClampPointOne: number;
  RowDownVoltageClampPointTwo: number;
  RowDownVoltageClampPointThree: number;
  StartColorOne: number;
  StartColorTwo: number;
  StartColorThree: number;
  StartColorFour: number;
  StartScanOne: number;
  StartScanTwo: number;
  StartScanThree: number;
  StartScanFour: number;
  DutyRation: number;
  DutyRationList: number[];
  RowMergeMode: number;
  BankPreset: number;
  BankPresetList: string[];
  BankPresetStr: string;
  RowBankVoltageRed: number;
  RowBankVoltageGreen: number;
  RowBankVoltageBlue: number;
  BackMode: number;
  LineClockPhase: number;
  LineDutyCycle: number;
  LineDutyCycleList: number[];
  LineOutPutDalay: number;
  TotalNumber: number;
  RowJiangPing: number;
  CurFlashIndex: number;
  CurFlashTotal: number;
  CurLeakageIndex: number;
  CurLeakageTotal: number;
  CurGrayIndex?: number;
  CurGrayTotal?: number;
  Value3D?: number;
  Value3DMax: number;
  RedOpenDetection: number;
  GreenOpenDetection: number;
  BlueOpenDetection: number;
  RedLowGrayFirstLine: number;
  GreenLowGrayFirstLine: number;
  BlueLowGrayFirstLine: number;
  RedPresentGain: number;
  GreenPresentGain: number;
  BluePresentGain: number;
  PreParamEnable: boolean;
  PreParamValue: number;
  IsLowPower: boolean;
  GearCurrent: number;
  DoubleClk?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ReadPMDataLen?: number;
  ReadPMDataRegisterAddr?: number;
}
export interface ChipLS9903ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RGBSQ: number;
  PmData?: string;
  DmFirstData?: string;
  DmSecondData?: string;
  DmThridData?: string;
  OEData?: string;
  BitsNum: number;
  SubFrameNum: number;
  Factor: number;
  FrequenceDivsion: number;
  FriedFreuquance: number;
  SystemClock: number;
  ShiftClockList: number[];
  ShiftClock: number;
  StarRefreshRate: number;
  StarRefreshRateList: number[];
  MaxRefreshRate: number;
  MaxRefreshRateList: number[];
  HighNumber: number;
  HighNumberList: number[];
  PositiveScan: number;
  NegetiveScan: number;
  BrightnessEfficiency: number;
  ShiftLenth: number;
  ScanType: number;
  GammaStartValue: number;
  GammaMaxValue: number;
  GammaShift: number;
  GameTable?: string;
  GammaValue: number;
  ContrastValue: number;
  MaxBrightness: number;
  IsSimplyfy?: boolean;
  RedJumpOne: number;
  RedJumpTwo: number;
  RedJumpThree: number;
  RedJumpFour: number;
  GreenJumpOne: number;
  GreenJumpTwo: number;
  GreenJumpThree: number;
  GreenJumpFour: number;
  BlueJumpOne: number;
  BlueJumpTwo: number;
  BlueJumpThree: number;
  BlueJumpFour: number;
  RedCompsentionOne: number;
  GreenCompsentionOne: number;
  BlueCompsentionOne: number;
  CompensateValue: number;
  MinWidth: number;
  OEHiLevel: number;
  OELoLevel: number;
  ClockPhase: number;
  ShadowZone: number;
  ShadowZeroVal0: number;
  ShadowZeroVal1: number;
  ShadowZeroVal2: number;
  RowShadow: number;
  LineCharge: number;
  ShadowThree: number;
  ErrorBegin: number;
  IsNewPcbVersion: boolean;
  ModeValue: number;
  ModeList: string[];
  IsLineShadowOK: boolean;
  IsRowSwitch: boolean;
  SelectRowSwitch: number;
  Select32Port: number;
  FirstLineRed: number;
  FirstLineGreen: number;
  FirstLineBlue: number;
  CurrentRed: number;
  CurrentGreen: number;
  CurrentBlue: number;
  RDataPhase: number;
  GDataPhase: number;
  BDataPhase: number;
  HighFrequenceStatus: number;
  Mode9739: number;
  PassThroughMode: number;
  FixValue: number;
  ROScale: number;
  ColEliminateUpPointOne: number;
  ColEliminateUpPointTwo: number;
  ColEliminateUpPointThree: number;
  ColUpVoltageOne: number;
  ColUpVoltageTwo: number;
  ColUpVoltageThree: number;
  CurrentThresholdVoltateOne: number;
  CurrentThresholdVoltateTwo: number;
  CurrentThresholdVoltateThree: number;
  ColUpDriveOne: number;
  ColUpDriveTwo: number;
  ColUpDriveThree: number;
  ModePinControlOne: number;
  ModePinControlTwo: number;
  ModePinControlThree: number;
  RowEliminateModeOne: number;
  RowEliminateModeTwo: number;
  RowEliminateModeThree: number;
  RowDownVoltagePointOne: number;
  RowDownVoltagePointTwo: number;
  RowDownVoltagePointThree: number;
  RowDownVoltageClampPointOne: number;
  RowDownVoltageClampPointTwo: number;
  RowDownVoltageClampPointThree: number;
  StartColorOne: number;
  StartColorTwo: number;
  StartColorThree: number;
  StartColorFour: number;
  StartScanOne: number;
  StartScanTwo: number;
  StartScanThree: number;
  StartScanFour: number;
  DutyRation: number;
  DutyRationList: number[];
  RowMergeMode: number;
  BankPreset: number;
  BankPresetList: string[];
  BankPresetStr: string;
  RowBankVoltageRed: number;
  RowBankVoltageGreen: number;
  RowBankVoltageBlue: number;
  BackMode: number;
  LineClockPhase: number;
  LineDutyCycle: number;
  LineDutyCycleList: number[];
  LineOutPutDalay: number;
  TotalNumber: number;
  RowJiangPing: number;
  CurFlashIndex: number;
  CurFlashTotal: number;
  CurLeakageIndex: number;
  CurLeakageTotal: number;
  CurGrayIndex?: number;
  CurGrayTotal?: number;
  Value3D?: number;
  Value3DMax: number;
  RedOpenDetection: number;
  GreenOpenDetection: number;
  BlueOpenDetection: number;
  RedLowGrayFirstLine: number;
  GreenLowGrayFirstLine: number;
  BlueLowGrayFirstLine: number;
  RedPresentGain: number;
  GreenPresentGain: number;
  BluePresentGain: number;
  PreParamEnable: boolean;
  PreParamValue: number;
  IsLowPower: boolean;
  GearCurrent: number;
  DoubleClk?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ReadPMDataLen?: number;
  ReadPMDataRegisterAddr?: number;
}
export interface ChipLS9903ExtendProperty extends ChipLS9903ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS9903ExtendProperty';
}
export interface ChipLS9903ExtendPropertyEncoded extends ChipLS9903ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS9903ExtendProperty';
}
