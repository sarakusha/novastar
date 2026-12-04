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
      RGBSQ: common.Int32_0, // #3445
      BitsNum: common.Int32_16, // #3447
      SubFrameNum: common.Int32_1, // #3449
      Factor: common.Int32_0, // #3451
      FrequenceDivsion: common.Int32_0, // #3453
      FriedFreuquance: common.Int32_60, // #3455
      SystemClock: common.Int32_0, // #3457
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #3459
      ShiftClock: common.Numeric_0, // #3461
      StarRefreshRate: common.Int32_0, // #3463
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3465
      MaxRefreshRate: common.Int32_0, // #3467
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #3469
      HighNumber: common.Int32_0, // #3471
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #3473
      PositiveScan: common.Int32_0, // #3475
      NegetiveScan: common.Int32_0, // #3477
      BrightnessEfficiency: common.Int32_0, // #3479
      ShiftLenth: common.Int32_0, // #3481
      ScanType: common.Int32_0, // #3483
      GammaStartValue: common.Int32_0, // #3485
      GammaMaxValue: common.Int32_0, // #3487
      GammaShift: common.Int32_0, // #3491
      GammaValue: common.Numeric_28, // #3493
      ContrastValue: common.Int32_0, // #3512
      MaxBrightness: common.Int32_0, // #3516
      RedJumpOne: common.Numeric_0, // #3518
      RedJumpTwo: common.Numeric_0, // #3520
      RedJumpThree: common.Numeric_0, // #3522
      RedJumpFour: common.Numeric_0, // #3524
      GreenJumpOne: common.Numeric_0, // #3526
      GreenJumpTwo: common.Numeric_0, // #3528
      GreenJumpThree: common.Numeric_0, // #3530
      GreenJumpFour: common.Numeric_0, // #3532
      BlueJumpOne: common.Numeric_0, // #3534
      BlueJumpTwo: common.Numeric_0, // #3536
      BlueJumpThree: common.Numeric_0, // #3538
      BlueJumpFour: common.Numeric_0, // #3540
      RedCompsentionOne: common.Numeric_0, // #3542
      GreenCompsentionOne: common.Numeric_0, // #3544
      BlueCompsentionOne: common.Numeric_0, // #3546
      CompensateValue: common.Numeric_0, // #3548
      MinWidth: common.Int32_0, // #3550
      OEHiLevel: common.Int32_0, // #3552
      OELoLevel: common.Int32_0, // #3554
      ClockPhase: common.Int32_0, // #3556
      ShadowZone: common.Int32_0, // #3558
      ShadowZeroVal0: common.Int32_0, // #3560
      ShadowZeroVal1: common.Int32_0, // #3562
      ShadowZeroVal2: common.Int32_0, // #3564
      RowShadow: common.Int32_0, // #3566
      LineCharge: common.Int32_0, // #3568
      ShadowThree: common.Int32_0, // #3570
      ErrorBegin: common.Int32_0, // #3572
      IsNewPcbVersion: common.Bool_false, // #3574
      ModeValue: common.Int32_0, // #3576
      ModeList: common.XMLArray(t.string, 'string'), // #3578
      IsLineShadowOK: common.Bool_false, // #3580
      IsRowSwitch: common.Bool_false, // #3582
      SelectRowSwitch: common.Int32_0, // #3584
      Select32Port: common.Int32_0, // #3586
      FirstLineRed: common.Int32_0, // #3588
      FirstLineGreen: common.Int32_0, // #3590
      FirstLineBlue: common.Int32_0, // #3592
      CurrentRed: common.Int32_0, // #3594
      CurrentGreen: common.Int32_0, // #3596
      CurrentBlue: common.Int32_0, // #3598
      RDataPhase: common.Int32_0, // #3600
      GDataPhase: common.Int32_0, // #3602
      BDataPhase: common.Int32_0, // #3604
      HighFrequenceStatus: common.Int32_0, // #3606
      Mode9739: common.Int32_0, // #3608
      PassThroughMode: common.Int32_0, // #3610
      FixValue: common.Int32_0, // #3612
      ROScale: common.Numeric_0, // #3614
      ColEliminateUpPointOne: common.Int32_0, // #3616
      ColEliminateUpPointTwo: common.Int32_0, // #3618
      ColEliminateUpPointThree: common.Int32_0, // #3620
      ColUpVoltageOne: common.Int32_0, // #3622
      ColUpVoltageTwo: common.Int32_0, // #3624
      ColUpVoltageThree: common.Int32_0, // #3626
      CurrentThresholdVoltateOne: common.Int32_0, // #3628
      CurrentThresholdVoltateTwo: common.Int32_0, // #3630
      CurrentThresholdVoltateThree: common.Int32_0, // #3632
      ColUpDriveOne: common.Int32_0, // #3634
      ColUpDriveTwo: common.Int32_0, // #3636
      ColUpDriveThree: common.Int32_0, // #3638
      ModePinControlOne: common.Int32_0, // #3640
      ModePinControlTwo: common.Int32_0, // #3642
      ModePinControlThree: common.Int32_0, // #3644
      RowEliminateModeOne: common.Int32_0, // #3646
      RowEliminateModeTwo: common.Int32_0, // #3648
      RowEliminateModeThree: common.Int32_0, // #3650
      RowDownVoltagePointOne: common.Int32_0, // #3652
      RowDownVoltagePointTwo: common.Int32_0, // #3654
      RowDownVoltagePointThree: common.Int32_0, // #3656
      RowDownVoltageClampPointOne: common.Int32_0, // #3658
      RowDownVoltageClampPointTwo: common.Int32_0, // #3660
      RowDownVoltageClampPointThree: common.Int32_0, // #3662
      StartColorOne: common.Int32_0, // #3664
      StartColorTwo: common.Int32_0, // #3666
      StartColorThree: common.Int32_0, // #3668
      StartColorFour: common.Int32_0, // #3670
      StartScanOne: common.Int32_0, // #3672
      StartScanTwo: common.Int32_0, // #3674
      StartScanThree: common.Int32_0, // #3676
      StartScanFour: common.Int32_0, // #3678
      DutyRation: common.Int32_0, // #3680
      DutyRationList: common.XMLArray(common.Numeric, 'double'), // #3682
      RowMergeMode: common.Int32_0, // #3684
      BankPreset: common.Int32_0, // #3686
      BankPresetList: common.XMLArray(t.string, 'string'), // #3688
      BankPresetStr: common.string_empty, // #3690
      RowBankVoltageRed: common.Int32_0, // #3692
      RowBankVoltageGreen: common.Int32_0, // #3694
      RowBankVoltageBlue: common.Int32_0, // #3696
      BackMode: common.Int32_0, // #3698
      LineClockPhase: common.Int32_0, // #3700
      LineDutyCycle: common.Int32_0, // #3702
      LineDutyCycleList: common.XMLArray(common.Numeric, 'double'), // #3704
      LineOutPutDalay: common.Int32_0, // #3706
      TotalNumber: common.Int32_0, // #3708
      RowJiangPing: common.Int32_0, // #3710
      CurFlashIndex: common.Int32_0, // #3712
      CurFlashTotal: common.Int32_0, // #3714
      CurLeakageIndex: common.Int32_0, // #3716
      CurLeakageTotal: common.Int32_0, // #3724
      Value3DMax: common.Int32_4559, // #3726
      RedOpenDetection: common.Int32_0, // #3728
      GreenOpenDetection: common.Int32_0, // #3730
      BlueOpenDetection: common.Int32_0, // #3732
      RedLowGrayFirstLine: common.Int32_0, // #3734
      GreenLowGrayFirstLine: common.Int32_0, // #3736
      BlueLowGrayFirstLine: common.Int32_0, // #3738
      RedPresentGain: common.Int32_0, // #3740
      GreenPresentGain: common.Int32_0, // #3742
      BluePresentGain: common.Int32_0, // #3744
      PreParamEnable: common.Bool_false, // #3746
      PreParamValue: common.Numeric_0, // #3748
      IsLowPower: common.Bool_false, // #3750
      GearCurrent: common.Int32_0,
    }),
    t.partial({
      PmData: new common.BufferFromBase64('PmData', 4096 /* IdentifierName */), // #3437
      DmFirstData: common.buffer_2048, // #3439
      DmSecondData: common.buffer_2048, // #3441
      DmThridData: common.buffer_2048, // #3443
      OEData: common.Base64, // #3489
      GameTable: new common.BufferFromBase64('GameTable', 1536 /* IdentifierName */), // #3514
      IsSimplyfy: common.Bool, // #3718
      CurGrayIndex: common.Int32, // #3720
      CurGrayTotal: common.Int32, // #3722
      Value3D: common.Int32, // #3752
      DoubleClk: common.Int32, // #3754
      IsUseNewModule: common.Bool, // #3766
      ChipLibVersion: common.UInt8, // #3768
      ReadPMDataLen: common.Int32, // #3770
      ReadPMDataRegisterAddr: common.UInt32,
    }),
  ],
  'ChipLS9903ExtendPropertyBase',
);
/**
 * Codec for {@link ChipLS9903ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS9903.decompiled.cs:3402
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
