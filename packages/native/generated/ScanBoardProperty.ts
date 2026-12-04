import * as t from 'io-ts';
import { DateFromISOString } from 'io-ts-types';
import * as common from '../lib/common';
import { CabinetInfomation } from './CabinetInfomation'; // import
import MaxValue from './MaxValue';
import { ChipAutoAdjustRefreshRateParamBase } from './unions/ChipAutoAdjustRefreshRateParamBase'; // import
import { ChipBaseExtendPropey } from './unions/ChipBaseExtendPropey'; // import
import { ChipCfgCurrentRange, ChipCfgCurrentRangeEnum } from './ChipCfgCurrentRange'; // import
import { ChipCfgCurrentRisingTime, ChipCfgCurrentRisingTimeEnum } from './ChipCfgCurrentRisingTime'; // import
import { ChipOperatingMode, ChipOperatingModeEnum } from './ChipOperatingMode'; // import
import { CoefType, CoefTypeEnum } from './CoefType'; // import
import { CoefficientSourceType, CoefficientSourceTypeEnum } from './CoefficientSourceType'; // import
import { CommonIrCabinetType, CommonIrCabinetTypeEnum } from './CommonIrCabinetType'; // import
import { ConfigFileVersionInfo } from './ConfigFileVersionInfo'; // import
import { ControlModeType, ControlModeTypeEnum } from './ControlModeType'; // import
import { CorrectType, CorrectTypeEnum } from './CorrectType'; // import
import { CustomGammaInfo } from './CustomGammaInfo'; // import
import { DataGroupOutPutMode, DataGroupOutPutModeEnum } from './DataGroupOutPutMode'; // import
import { DecodeChipParamBase } from './unions/DecodeChipParamBase'; // import
import { DecodeParamCbb } from './DecodeParamCbb'; // import
import { DriverCurrentSpeedType, DriverCurrentSpeedTypeEnum } from './DriverCurrentSpeedType'; // import
import { FlashTopology } from './FlashTopology'; // import
import { FrequencyType, FrequencyTypeEnum } from './FrequencyType'; // import
import { GhostRemoveModeType, GhostRemoveModeTypeEnum } from './GhostRemoveModeType'; // import
import { GrayModeType, GrayModeTypeEnum } from './GrayModeType'; // import
import { GrayRealizeType, GrayRealizeTypeEnum } from './GrayRealizeType'; // import
import { IrRegularCabinetProperty } from './IrRegularCabinetProperty'; // import
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { LS9917Data } from './LS9917Data'; // import
import { LS9918Data } from './LS9918Data'; // import
import { LS9919Data } from './LS9919Data'; // import
import { LS9920Data } from './LS9920Data'; // import
import { LS9926Data } from './LS9926Data'; // import
import { LS9929CData } from './LS9929CData'; // import
import { LS9929Data } from './LS9929Data'; // import
import { LS9930Data } from './LS9930Data'; // import
import { LS9933Data } from './LS9933Data'; // import
import { LS9935Data } from './LS9935Data'; // import
import { LS9960Data } from './LS9960Data'; // import
import { LS9961Data } from './LS9961Data'; // import
import { LowGrayQueryMode, LowGrayQueryModeEnum } from './LowGrayQueryMode'; // import
import { ModuleCascadeDiretion, ModuleCascadeDiretionEnum } from './ModuleCascadeDiretion'; // import
import { PriorityMode, PriorityModeEnum } from './PriorityMode'; // import
import { RotateAngle, RotateAngleEnum } from './RotateAngle'; // import
import { ScanCorrectionParams } from './ScanCorrectionParams'; // import
import {
  ShowTypeWhenPortDisconnected,
  ShowTypeWhenPortDisconnectedEnum,
} from './ShowTypeWhenPortDisconnected'; // import
import { SmartSetMode, SmartSetModeEnum } from './SmartSetMode'; // import
import { SpecialFrameRateInfo } from './SpecialFrameRateInfo'; // import
import { VirtualModeType, VirtualModeTypeEnum } from './VirtualModeType'; // import
/**
 * Codec for interface {@link ScanBoardProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:40865
 */
export const ScanBoardProperty = t.intersection(
  [
    t.type({
      NewRcfgxVersion: common.string_20, // #40952
      ProgramVersion: common.string_empty, // #40964
      GammaValue: common.UInt8_28, // #40982
      RedGain: common.Int32_255, // #40984
      BlueGain: common.Int32_255, // #40986
      GreenGain: common.Int32_255, // #40988
      VRedGain: common.Int32_255, // #40996
      IsChromaCorrentionLowGray: common.Bool_true, // #40998
      CoefTypeMode: common.withDefault(CoefType, 'common'), // #41010
      Width: common.Int32_32, // #41012
      Height: common.Int32_16, // #41014
      GroupNumHeight: common.Int32_1, // #41016
      GroupNumWidth: common.Int32_1, // #41018
      ModuleCols: common.Int32_1, // #41020
      ModuleRows: common.Int32_1, // #41022
      PhysicalDataGroupNum: common.Int32_2, // #41024
      LogicalDataGroupNum: common.Int32_8, // #41032
      RefNumPerVs: common.Int32_4, // #41034
      GrayDepth: common.UInt8_12, // #41036
      GrayMode: common.withDefault(GrayModeType, 'Normallight'), // #41038
      GrayRealize: common.withDefault(GrayRealizeType, 'HGHR'), // #41044
      LineScanTime: common.Int32_5, // #41046
      GhostRemoveType: common.withDefault(GhostRemoveModeType, 'Unknown'), // #41048
      BlankUnitNumPerScan: common.Int32_25, // #41050
      RowChangePoint: common.Int32_3, // #41054
      TinyLineFeedMoment: common.Int32_2, // #41056
      LightTimeRatio: common.Int32_100, // #41058
      LightTime: common.Int32_2650, // #41060
      LightTimeNum2: common.Int32_2650, // #41062
      ShiftUnitNum: common.Int32_32, // #41064
      PointNumberPerDriver: common.Int32_32, // #41066
      TotalUnitNum: common.withDefault(common.Int32, 267), // #41068
      DclkUnitCycle: common.UInt8_10, // #41070
      DclkPhase: common.UInt8_2, // #41072
      DclkHigh: common.UInt8_5, // #41074
      DclkHighRatio: common.UInt8_50, // #41076
      GCLKRate: common.UInt8_10, // #41078
      GCLKPhase: common.UInt8_5, // #41080
      GCLKDuty: common.UInt8_5, // #41082
      CtrlEndPoint: common.Int32_20, // #41086
      SubFields: common.Int32_4, // #41092
      TotalGclkUnitNumPerScan: common.UInt16_4096, // #41096
      AddrExtend: common.UInt8_5, // #41098
      TotalLightCdfResault: common.withDefault(common.Int32, 65535), // #41100
      LogicalShiftUnitNum: common.Int32_128, // #41110
      M1TranCntNum: common.Int32_3, // #41112
      M2TranCntNum: common.Int32_3, // #41120
      IsConnectSmartModule: common.Bool_true, // #41122
      IsNoSmartModule: common.Bool_true, // #41126
      ColorMatrix: common.XMLArray(common.Int32, 'int'), // #41138
      GclkNumPerScan: common.UInt16_4096, // #41160
      IsNoCorrectionThresholdEable: common.Bool_true, // #41170
      RedNoCorrectionAttenuation: common.UInt16_2048, // #41172
      GreenNoCorrectionAttenuation: common.UInt16_2048, // #41174
      BlueNoCorrectionAttenuation: common.UInt16_2048, // #41176
      VirRedNoCorrectionAttenuation: common.UInt16_2048, // #41194
      CabinetRotateAngle: common.withDefault(RotateAngle, 'R_360'), // #41196
      IsClearGhost: common.Bool_true, // #41204
      SerialDecodeRepeatTimes: common.UInt8_1, // #41216
      IsSupportHighLoad: common.Bool_true, // #41240
      LowAshCompensationOne5253: common.UInt8_100, // #41242
      LowAshCompensationTwo5253: common.UInt8_100, // #41250
      OperatingMode: common.withDefault(ChipOperatingMode, 'Unknown'), // #41276
      IsOpenSetGainValue: common.Bool_true, // #41280
      CurrentRisingTime: common.withDefault(ChipCfgCurrentRisingTime, 'CurrentRising2'), // #41284
      RedSpeedType: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #41286
      GreenSpeedType: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #41288
      BlueSpeedType: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #41298
      MBI515xDhT: common.UInt8_3, // #41306
      EliminatePotential: common.Int32_3, // #41316
      Max2053Gamma: common.withDefault(common.Numeric, 100), // #41318
      MaxGammaValue: common.withDefault(common.Int32, 4096), // #41324
      UnitIcCount: common.Int32_255, // #41350
      ICNumber: common.UInt8_5, // #41354
      BlankOptimizationLevel: common.UInt8_1, // #41358
      Support22BitModel: common.Bool_true, // #41372
      Auto5252ResetTime: common.withDefault(DateFromISOString, new Date(2017, 0, 1, 0, 0, 59)), // #41376
      GclkFreqP: common.UInt8_12, // #41378
      GclkFreqM: common.UInt8_3, // #41380
      GclkFreqN: common.UInt8_2, // #41382
      GclkFreqDIV: common.UInt8_2, // #41384
      GclkFreqG: common.UInt8_2, // #41386
      vsFreq: common.withDefault(common.Numeric, 16.666666), // #41388
      DclkNumFor2055: common.Int32_1, // #41390
      GclkNumFor2055: common.Int32_128, // #41392
      GCLKRate2055: common.withDefault(common.Numeric, 10), // #41394
      DisplayMode: common.UInt8_255, // #41396
      RealPhysicalGroupNum: common.Int32_2, // #41400
      ShadowEliminationPotentialLevel: common.UInt8_5, // #41402
      LineBlankVoltage: common.UInt8_2, // #41404
      StartScan1: common.UInt8_15, // #41406
      StartScan2: common.UInt8_31, // #41408
      StartScan3: common.withDefault(common.UInt8, 47), // #41410
      StartScan4: common.withDefault(common.UInt8, 63), // #41416
      RealBrightnessOf2053: common.UInt8_255, // #41418
      BrightPriorityMode: common.withDefault(PriorityMode, 'Contrast'), // #41446
      IsSupportExtendProperty: common.Bool_true, // #41474
      Brightness: common.Int32_255, // #41476
      RedBright: common.Int32_255, // #41478
      BlueBright: common.Int32_255, // #41480
      GreenBright: common.Int32_255, // #41482
      VRedBright: common.Int32_255, // #41484
      WhiteBright: common.Int32_255, // #41486
      RedBrightEx: common.Int32_240, // #41488
      GreenBrightEx: common.Int32_240, // #41490
      BlueBrightEx: common.Int32_240, // #41492
      WhiteBrightEx: common.Int32_240, // #41504
      BalnkStartTime: common.Int32_20, // #41512
      FrequencyType: common.withDefault(FrequencyType, 'V10'), // #41522
      ScanJitterWidth: common.UInt8_6, // #41524
      GammaDepth: common.withDefault(common.UInt8, 18), // #41526
      LowGrayXbitClose: common.UInt8_2, // #41528
      LowGrayXbitOpen: common.UInt8_2, // #41542
      IsSupportIC: common.Bool_true, // #41548
      IsCloseLcdBacklight: common.Bool_true, // #41550
      LowGray: common.UInt8_2,
    }),
    t.partial({
      ConfigFileVersion: ConfigFileVersionInfo, // #40956
      LEDCtrlStatus: ControlModeType, // #40958
      VirtualMode: VirtualModeType, // #40960
      IncAddrPerDrive: common.Int32, // #40962
      isSupportMulticolorGamma: common.Bool, // #40966
      RedGammaTable: common.buffer_GAMMAVALUE_COUNT, // #40968
      GreenGammaTable: common.buffer_GAMMAVALUE_COUNT, // #40970
      BlueGammaTable: common.buffer_GAMMAVALUE_COUNT, // #40972
      ExtendRedGammaTable: common.buffer_GAMMAVALUE_COUNT, // #40974
      ExtendGreenGammaTable: common.buffer_GAMMAVALUE_COUNT, // #40976
      ExtendBlueGammaTable: common.buffer_GAMMAVALUE_COUNT, // #40978
      NewGammaTable: common.Base64, // #40980
      VedioMode: common.UInt8, // #40990
      IsEnableCalibration: common.Bool, // #40992
      CoefSourceType: CoefficientSourceType, // #40994
      CorrectionMode: CorrectType, // #41000
      ThreasholdOfPointDetect: common.Int32, // #41002
      IsIrRegular: common.Bool, // #41004
      StandardLedModuleProp: LEDModuleProperty, // #41006
      X: common.Int32, // #41008
      Y: common.Int32, // #41026
      ModCascadeType: ModuleCascadeDiretion, // #41028
      CoordinateForCabinetJsonStr: t.string, // #41030
      PointTableData: common.Base64, // #41040
      IsLightFrom1stGray: common.Bool, // #41042
      IsSM5266Decode: common.Bool, // #41052
      LatDelay: common.Int32, // #41084
      TinyAfterglowMoment: common.Int32, // #41088
      SubFieldPart: new common.BufferFromBase64(
        'SubFieldPart',
        MaxValue.MAX_SUBFIELDPART_COUNT /* SimpleMemberAccessExpression */,
      ), // #41090
      OEData: new common.BufferFromBase64(
        'OEData',
        MaxValue.MAX_OETABLE_LENGHT /* SimpleMemberAccessExpression */,
      ), // #41094
      LowGrayCompensation: common.UInt8, // #41102
      LowGrayQuery: LowGrayQueryMode, // #41104
      IsNewOERamEnable: common.Bool, // #41106
      IsLowGrayRamEnable: common.Bool, // #41108
      IsEnableTranCntNum: common.Bool, // #41114
      AutoCorrectLightUpload: common.Bool, // #41116
      AutoCorrectLightUploadIsSupport: common.Bool, // #41118
      TempOEValue: common.Numeric, // #41124
      IsConnectHubMonitor: common.Bool, // #41128
      OfflineFrame: ShowTypeWhenPortDisconnected, // #41130
      DriverFucntion: common.UInt8, // #41132
      ABCDRollOver: common.Bool, // #41134
      ScanSequenceAdjustEn: common.Bool, // #41136
      LightFlashClose: common.Bool, // #41140
      SmartSetMode, // #41142
      RamAData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41144
      RamBData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41146
      RamCData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41148
      RamDData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41150
      ICRamAData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41152
      ICRamDData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41154
      IsDExtendMode: common.Bool, // #41156
      Is64DataGroup: common.Bool, // #41158
      IsSymmetricalOutputMode: common.Bool, // #41162
      RedNoCorrectionThreshold: common.UInt16, // #41164
      GreenNoCorrectionThreshold: common.UInt16, // #41166
      BlueNoCorrectionThreshold: common.UInt16, // #41168
      VirRedNoCorrectionThreshold: common.UInt16, // #41178
      TwentyDataGroupEnable: common.Bool, // #41180
      GroupSwapEnable: common.Bool, // #41182
      GroupSwapInfo: common.buffer_MAX_SCANNER_DATAGROUP, // #41184
      MonitorGroupSwapEnable: common.Bool, // #41186
      MonitorGroupSwapInfo: new common.BufferFromBase64(
        'MonitorGroupSwapInfo',
        MaxValue.MAX_MONITOR_DATAGROUP /* SimpleMemberAccessExpression */,
      ), // #41188
      Mbi5042GrayEnhanced: common.Bool, // #41190
      My9262GrayEnhanced: common.Bool, // #41192
      Mbi5166GrayEnhanced: common.Bool, // #41198
      IsLowAshOptimization: common.Bool, // #41200
      IsEnableMonitorRGB: common.Bool, // #41202
      MonitorRGBCode: common.buffer_COLOR_COUNT, // #41206
      Is24DataGroup: common.Bool, // #41208
      Is28DataGroup: common.Bool, // #41210
      OtherRefreshNumParams: new common.BufferFromBase64(
        'OtherRefreshNumParams',
        MaxValue.MAX_OTHER_REFRESH_NUM_PARAMS_COUNT /* SimpleMemberAccessExpression */,
      ), // #41212
      IsEnableOtherRefreshNumParams: common.Bool, // #41214
      CommonIrCabinetMode: CommonIrCabinetType, // #41218
      IsSupportLowLatencyPointTable: common.Bool, // #41220
      IsGhostSignalNegation: common.Bool, // #41222
      IsCloseGhostSignal: common.Bool, // #41224
      IsReverseScanOutput: common.Bool, // #41226
      DataGroupOutPutType: DataGroupOutPutMode, // #41228
      IsStarSwipPoint: common.Bool, // #41230
      IsOpenProtection: common.Bool, // #41232
      IsOpenClearBlankLine: common.Bool, // #41234
      IsOpenLowAshCompensation: common.Bool, // #41236
      LowAshCompensationOne: common.UInt8, // #41238
      LowAshCompensationTwo: common.UInt8, // #41244
      PowerOnBrightnessAdjustEn: common.Bool, // #41246
      OpenEMCFunValue: common.UInt8, // #41248
      EnFrameTimeMgt: common.Bool, // #41252
      ReduceHighContrast: common.UInt8, // #41254
      IsChipSUM2117: common.Bool, // #41256
      IsStartDoubleLock: common.Bool, // #41258
      CurrentPosition: common.Int32, // #41260
      CurrentPhase: common.Int32, // #41262
      IsChipSUM2017TD: common.Bool, // #41264
      IsStartDoubleLock2017TD: common.Bool, // #41266
      CurrentPosition2017TD: common.Int32, // #41268
      CurrentPhase2017TD: common.Int32, // #41270
      RPositiveNegativeValue: common.Bool, // #41272
      GPositiveNegativeValue: common.Bool, // #41274
      BPositiveNegativeValue: common.Bool, // #41278
      CabinetInfo: CabinetInfomation, // #41282
      CurrentRange: ChipCfgCurrentRange, // #41290
      EnableEnhanceFirstScan: common.Bool, // #41292
      FirstScanCompensation: common.Int32, // #41294
      OtherScanCompenscation: common.Int32, // #41296
      MBI515xDeltaT: common.UInt8, // #41300
      PreChargeTime: common.Int32, // #41302
      IsOpen5958Exchange: common.Bool, // #41304
      EliminateMode: common.Int32, // #41308
      IrCabinetProp: IrRegularCabinetProperty, // #41310
      FlashPTopology: FlashTopology, // #41312
      Exceed256DataIsValid: common.Bool, // #41314
      IsKillMode: common.Bool, // #41320
      SpecialFrameRate: SpecialFrameRateInfo, // #41322
      LS9960Data, // #41326
      LS9918Data, // #41328
      LS9918orSC6618Flag: common.Int32, // #41330
      LS9929Data, // #41332
      LS9935Data, // #41334
      LS9930Data, // #41336
      LS9929CData, // #41338
      LS9933Data, // #41340
      LS9961Data, // #41342
      LS9926Data, // #41344
      LS9919Data, // #41346
      LS9920Data, // #41348
      LS9917Data, // #41352
      ScanShiftForImageData: common.UInt16, // #41356
      Enable18BitModel: common.Bool, // #41360
      Enable22BitModel: common.Bool, // #41362
      EnableDirectMode: common.Bool, // #41364
      ABCSignalDelayEnable: common.Bool, // #41366
      DESignalDelayEnable: common.Bool, // #41368
      ABCDESignalDelayTime: common.UInt8, // #41370
      AutoOrManual5252ResetSwitch: common.Bool, // #41374
      IntervalDate5252: common.UInt8, // #41398
      ShadowEliminationEnhancedEnable: common.Bool, // #41412
      BlankFinetuning: common.UInt8, // #41414
      ChipIs5124NewFlag: common.UInt8, // #41420
      Driver24BitEn: common.UInt8, // #41422
      RegGroupCnt: common.Int32, // #41424
      RegCgfMode: common.UInt8, // #41426
      DrivedDclkModeContinuation: common.UInt8, // #41428
      DrivedDclkMode: common.UInt8, // #41430
      LatchDclkMode: common.UInt8, // #41432
      FirstGclkScanAdjust: common.UInt8, // #41434
      BadPointEn: common.UInt8, // #41436
      BadPointNum: common.UInt8, // #41438
      DataHighLow: common.Bool, // #41440
      DecodeChipParamExtendProp: DecodeChipParamBase, // #41442
      ChipAutoAdjustRefreshRateParam: ChipAutoAdjustRefreshRateParamBase, // #41444
      CustomGammaInfo, // #41452
      IntegratedRCChip: common.Bool, // #41454
      IsSupportChipAutoRate: common.Bool, // #41456
      ScanCorrectParams: ScanCorrectionParams, // #41458
      RCFGXVersion: t.string, // #41460
      IOExtend: common.UInt8, // #41462
      ScannBdSubpixelVal: common.UInt8, // #41464
      IsSupport18BitGammaV2: common.Bool, // #41466
      DecodeRAM: new common.BufferFromBase64('DecodeRAM', 0 /* NumericLiteralExpression */), // #41468
      IsSetLowEffectGamma: common.Bool, // #41470
      AshValue: common.Int32, // #41472
      StepValue: common.Int32, // #41494
      IsEnableBrightDarkLine: common.Bool, // #41496
      IsEnableTotalGrayScale: common.Bool, // #41498
      IsEnableModuleStandardAdj: common.Bool, // #41500
      IsEnableBlueAndWhite: common.Bool, // #41502
      IsEnablePAM: common.Bool, // #41506
      AutoHotCorrectLightUpload: common.Bool, // #41508
      RamA_100Data: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41510
      RamD_100Data: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #41514
      IsSupportDataMapping: common.Bool, // #41516
      OpenEMCFunValue1: common.UInt8, // #41518
      OpenEMCFunValue2: common.UInt8, // #41520
      ChipPropey: ChipBaseExtendPropey, // #41530
      LowPayXbitClose: common.UInt8, // #41532
      LowPayXbitOpen: common.UInt8, // #41534
      DecodeParamCBB: DecodeParamCbb, // #41536
      Frequency21Param: common.Base64, // #41538
      AutobyteFrequency21: common.Base64, // #41540
      OddEvenScan: common.UInt8, // #41544
      IsHighIC: common.Bool, // #41546
      IsCloseRgbMisalignment: common.Bool,
    }),
  ],
  'ScanBoardProperty',
);
export interface ScanBoardProperty extends t.TypeOf<typeof ScanBoardProperty> {
  ConfigFileVersion?: ConfigFileVersionInfo;
  LEDCtrlStatus?: ControlModeTypeEnum;
  VirtualMode?: VirtualModeTypeEnum;
  CoefSourceType?: CoefficientSourceTypeEnum;
  CorrectionMode?: CorrectTypeEnum;
  CoefTypeMode: CoefTypeEnum;
  StandardLedModuleProp?: LEDModuleProperty;
  ModCascadeType?: ModuleCascadeDiretionEnum;
  GrayMode: GrayModeTypeEnum;
  GrayRealize: GrayRealizeTypeEnum;
  GhostRemoveType: GhostRemoveModeTypeEnum;
  LowGrayQuery?: LowGrayQueryModeEnum;
  OfflineFrame?: ShowTypeWhenPortDisconnectedEnum;
  SmartSetMode?: SmartSetModeEnum;
  CabinetRotateAngle: RotateAngleEnum;
  CommonIrCabinetMode?: CommonIrCabinetTypeEnum;
  DataGroupOutPutType?: DataGroupOutPutModeEnum;
  OperatingMode: ChipOperatingModeEnum;
  CabinetInfo?: CabinetInfomation;
  CurrentRisingTime: ChipCfgCurrentRisingTimeEnum;
  CurrentRange?: ChipCfgCurrentRangeEnum;
  RedSpeedType: DriverCurrentSpeedTypeEnum;
  GreenSpeedType: DriverCurrentSpeedTypeEnum;
  BlueSpeedType: DriverCurrentSpeedTypeEnum;
  IrCabinetProp?: IrRegularCabinetProperty;
  FlashPTopology?: FlashTopology;
  SpecialFrameRate?: SpecialFrameRateInfo;
  LS9960Data?: LS9960Data;
  LS9918Data?: LS9918Data;
  LS9929Data?: LS9929Data;
  LS9935Data?: LS9935Data;
  LS9930Data?: LS9930Data;
  LS9929CData?: LS9929CData;
  LS9933Data?: LS9933Data;
  LS9961Data?: LS9961Data;
  LS9926Data?: LS9926Data;
  LS9919Data?: LS9919Data;
  LS9920Data?: LS9920Data;
  LS9917Data?: LS9917Data;
  BrightPriorityMode: PriorityModeEnum;
  DecodeChipParamExtendProp?: DecodeChipParamBase;
  ChipAutoAdjustRefreshRateParam?: ChipAutoAdjustRefreshRateParamBase;
  CustomGammaInfo?: CustomGammaInfo;
  ScanCorrectParams?: ScanCorrectionParams;
  FrequencyType: FrequencyTypeEnum;
  ChipPropey?: ChipBaseExtendPropey;
  DecodeParamCBB?: DecodeParamCbb;
}
