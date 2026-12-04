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
import { DriverCurrentSpeedType, DriverCurrentSpeedTypeEnum } from './DriverCurrentSpeedType'; // import
import { FlashTopology } from './FlashTopology'; // import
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:38629
 */
export const ScanBoardProperty = t.intersection(
  [
    t.type({
      NewRcfgxVersion: common.string_20, // #38718
      RCFGXVersion: common.withDefault(t.string, '\u672A\u77E5'), // #38720
      ProgramVersion: common.string_empty, // #38732
      GammaValue: common.UInt8_28, // #38750
      Brightness: common.Int32_255, // #38752
      RedBright: common.Int32_255, // #38754
      BlueBright: common.Int32_255, // #38756
      GreenBright: common.Int32_255, // #38758
      VRedBright: common.Int32_255, // #38760
      RedGain: common.Int32_255, // #38762
      BlueGain: common.Int32_255, // #38764
      GreenGain: common.Int32_255, // #38766
      VRedGain: common.Int32_255, // #38774
      IsChromaCorrentionLowGray: common.Bool_true, // #38776
      CoefTypeMode: common.withDefault(CoefType, 'common'), // #38788
      Width: common.Int32_32, // #38790
      Height: common.Int32_16, // #38792
      GroupNumHeight: common.Int32_1, // #38794
      GroupNumWidth: common.Int32_1, // #38796
      ModuleCols: common.Int32_1, // #38798
      ModuleRows: common.Int32_1, // #38800
      PhysicalDataGroupNum: common.Int32_2, // #38802
      LogicalDataGroupNum: common.Int32_8, // #38810
      RefNumPerVs: common.Int32_4, // #38812
      GrayDepth: common.UInt8_12, // #38814
      GrayMode: common.withDefault(GrayModeType, 'Normallight'), // #38816
      GrayRealize: common.withDefault(GrayRealizeType, 'HGHR'), // #38822
      LineScanTime: common.Int32_5, // #38824
      GhostRemoveType: common.withDefault(GhostRemoveModeType, 'Unknown'), // #38826
      BlankUnitNumPerScan: common.Int32_25, // #38828
      RowChangePoint: common.Int32_3, // #38832
      TinyLineFeedMoment: common.Int32_2, // #38834
      LightTimeRatio: common.Int32_100, // #38836
      LightTime: common.Int32_2650, // #38838
      LightTimeNum2: common.Int32_2650, // #38840
      ShiftUnitNum: common.Int32_32, // #38842
      PointNumberPerDriver: common.Int32_32, // #38844
      TotalUnitNum: common.withDefault(common.Int32, 267), // #38846
      DclkUnitCycle: common.UInt8_10, // #38848
      DclkPhase: common.UInt8_2, // #38850
      DclkHigh: common.UInt8_5, // #38852
      DclkHighRatio: common.UInt8_50, // #38854
      GCLKRate: common.UInt8_10, // #38856
      GCLKPhase: common.UInt8_5, // #38858
      GCLKDuty: common.UInt8_5, // #38860
      CtrlEndPoint: common.withDefault(common.Int32, 20), // #38864
      SubFields: common.Int32_4, // #38870
      TotalGclkUnitNumPerScan: common.UInt16_4096, // #38874
      AddrExtend: common.UInt8_5, // #38876
      TotalLightCdfResault: common.withDefault(common.Int32, 65535), // #38878
      LogicalShiftUnitNum: common.Int32_128, // #38888
      M1TranCntNum: common.Int32_3, // #38890
      M2TranCntNum: common.Int32_3, // #38898
      IsConnectSmartModule: common.Bool_true, // #38900
      IsNoSmartModule: common.Bool_true, // #38904
      ColorMatrix: common.XMLArray(common.Int32, 'int'), // #38916
      GclkNumPerScan: common.UInt16_4096, // #38938
      IsNoCorrectionThresholdEable: common.Bool_true, // #38948
      RedNoCorrectionAttenuation: common.UInt16_2048, // #38950
      GreenNoCorrectionAttenuation: common.UInt16_2048, // #38952
      BlueNoCorrectionAttenuation: common.UInt16_2048, // #38954
      VirRedNoCorrectionAttenuation: common.UInt16_2048, // #38972
      CabinetRotateAngle: common.withDefault(RotateAngle, 'R_360'), // #38974
      IsClearGhost: common.Bool_true, // #38982
      SerialDecodeRepeatTimes: common.UInt8_1, // #39018
      LowAshCompensationOne5253: common.UInt8_100, // #39020
      LowAshCompensationTwo5253: common.UInt8_100, // #39028
      OperatingMode: common.withDefault(ChipOperatingMode, 'Unknown'), // #39054
      IsOpenSetGainValue: common.Bool_true, // #39058
      CurrentRisingTime: common.withDefault(ChipCfgCurrentRisingTime, 'CurrentRising2'), // #39062
      RedSpeedType: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #39064
      GreenSpeedType: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #39066
      BlueSpeedType: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #39078
      MBI515xDhT: common.UInt8_3, // #39080
      PreChargeTime: common.Int32_1, // #39086
      EliminatePotential: common.Int32_3, // #39096
      Max2053Gamma: common.withDefault(common.Numeric, 100), // #39098
      MaxGammaValue: common.withDefault(common.Int32, 4096), // #39104
      UnitIcCount: common.Int32_255, // #39130
      ICNumber: common.UInt8_5, // #39134
      BlankOptimizationLevel: common.UInt8_1, // #39138
      Support22BitModel: common.Bool_true, // #39152
      Auto5252ResetTime: common.withDefault(DateFromISOString, new Date(2017, 0, 1, 0, 0, 59)), // #39156
      GclkFreqP: common.UInt8_12, // #39158
      GclkFreqM: common.UInt8_3, // #39160
      GclkFreqN: common.UInt8_2, // #39162
      GclkFreqDIV: common.UInt8_2, // #39164
      GclkFreqG: common.UInt8_2, // #39166
      vsFreq: common.withDefault(common.Numeric, 16.666666), // #39168
      DclkNumFor2055: common.Int32_1, // #39170
      GclkNumFor2055: common.Int32_128, // #39172
      GCLKRate2055: common.withDefault(common.Numeric, 10), // #39174
      DisplayMode: common.UInt8_255, // #39176
      RealPhysicalGroupNum: common.Int32_2, // #39180
      ShadowEliminationPotentialLevel: common.UInt8_5, // #39182
      LineBlankVoltage: common.UInt8_2, // #39184
      StartScan1: common.UInt8_15, // #39186
      StartScan2: common.UInt8_31, // #39188
      StartScan3: common.withDefault(common.UInt8, 47), // #39190
      StartScan4: common.withDefault(common.UInt8, 63), // #39196
      RealBrightnessOf2053: common.UInt8_255, // #39198
      BrightPriorityMode: common.withDefault(PriorityMode, 'Contrast'), // #39226
      IsSupportExtendProperty: common.Bool_true, // #39238
      LowGray: common.UInt8_2,
    }),
    t.partial({
      ConfigFileVersion: ConfigFileVersionInfo, // #38724
      LEDCtrlStatus: ControlModeType, // #38726
      VirtualMode: VirtualModeType, // #38728
      IncAddrPerDrive: common.Int32, // #38730
      isSupportMulticolorGamma: common.Bool, // #38734
      RedGammaTable: common.buffer_GAMMAVALUE_COUNT, // #38736
      GreenGammaTable: common.buffer_GAMMAVALUE_COUNT, // #38738
      BlueGammaTable: common.buffer_GAMMAVALUE_COUNT, // #38740
      ExtendRedGammaTable: common.buffer_GAMMAVALUE_COUNT, // #38742
      ExtendGreenGammaTable: common.buffer_GAMMAVALUE_COUNT, // #38744
      ExtendBlueGammaTable: common.buffer_GAMMAVALUE_COUNT, // #38746
      NewGammaTable: common.Base64, // #38748
      VedioMode: common.UInt8, // #38768
      IsEnableCalibration: common.Bool, // #38770
      CoefSourceType: CoefficientSourceType, // #38772
      CorrectionMode: CorrectType, // #38778
      ThreasholdOfPointDetect: common.Int32, // #38780
      IsIrRegular: common.Bool, // #38782
      StandardLedModuleProp: LEDModuleProperty, // #38784
      X: common.Int32, // #38786
      Y: common.Int32, // #38804
      ModCascadeType: ModuleCascadeDiretion, // #38806
      CoordinateForCabinetJsonStr: t.string, // #38808
      PointTableData: common.Base64, // #38818
      IsLightFrom1stGray: common.Bool, // #38820
      IsSM5266Decode: common.Bool, // #38830
      LatDelay: common.Int32, // #38862
      TinyAfterglowMoment: common.Int32, // #38866
      SubFieldPart: new common.BufferFromBase64(
        'SubFieldPart',
        MaxValue.MAX_SUBFIELDPART_COUNT /* SimpleMemberAccessExpression */,
      ), // #38868
      OEData: new common.BufferFromBase64(
        'OEData',
        MaxValue.MAX_OETABLE_LENGHT /* SimpleMemberAccessExpression */,
      ), // #38872
      LowGrayCompensation: common.UInt8, // #38880
      LowGrayQuery: LowGrayQueryMode, // #38882
      IsNewOERamEnable: common.Bool, // #38884
      IsLowGrayRamEnable: common.Bool, // #38886
      IsEnableTranCntNum: common.Bool, // #38892
      AutoCorrectLightUpload: common.Bool, // #38894
      AutoCorrectLightUploadIsSupport: common.Bool, // #38896
      TempOEValue: common.Numeric, // #38902
      IsConnectHubMonitor: common.Bool, // #38906
      OfflineFrame: ShowTypeWhenPortDisconnected, // #38908
      DriverFucntion: common.UInt8, // #38910
      ABCDRollOver: common.Bool, // #38912
      ScanSequenceAdjustEn: common.Bool, // #38914
      LightFlashClose: common.Bool, // #38918
      SmartSetMode, // #38920
      RamAData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #38922
      RamBData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #38924
      RamCData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #38926
      RamDData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #38928
      ICRamAData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #38930
      ICRamDData: common.buffer_MAX_MULTIPLE_CHIP_TABLELEN, // #38932
      IsDExtendMode: common.Bool, // #38934
      Is64DataGroup: common.Bool, // #38936
      IsSymmetricalOutputMode: common.Bool, // #38940
      RedNoCorrectionThreshold: common.UInt16, // #38942
      GreenNoCorrectionThreshold: common.UInt16, // #38944
      BlueNoCorrectionThreshold: common.UInt16, // #38946
      VirRedNoCorrectionThreshold: common.UInt16, // #38956
      TwentyDataGroupEnable: common.Bool, // #38958
      GroupSwapEnable: common.Bool, // #38960
      GroupSwapInfo: common.buffer_MAX_SCANNER_DATAGROUP, // #38962
      MonitorGroupSwapEnable: common.Bool, // #38964
      MonitorGroupSwapInfo: new common.BufferFromBase64(
        'MonitorGroupSwapInfo',
        MaxValue.MAX_MONITOR_DATAGROUP /* SimpleMemberAccessExpression */,
      ), // #38966
      Mbi5042GrayEnhanced: common.Bool, // #38968
      My9262GrayEnhanced: common.Bool, // #38970
      Mbi5166GrayEnhanced: common.Bool, // #38976
      IsLowAshOptimization: common.Bool, // #38978
      IsEnableMonitorRGB: common.Bool, // #38980
      MonitorRGBCode: common.buffer_COLOR_COUNT, // #38984
      Is24DataGroup: common.Bool, // #38986
      Is28DataGroup: common.Bool, // #38988
      OtherRefreshNumParams: new common.BufferFromBase64(
        'OtherRefreshNumParams',
        MaxValue.MAX_OTHER_REFRESH_NUM_PARAMS_COUNT /* SimpleMemberAccessExpression */,
      ), // #38990
      IsEnableOtherRefreshNumParams: common.Bool, // #38992
      CommonIrCabinetMode: CommonIrCabinetType, // #38994
      IsSupportHighLoad: common.Bool, // #38996
      IsSupportLowLatencyPointTable: common.Bool, // #38998
      IsGhostSignalNegation: common.Bool, // #39000
      IsCloseGhostSignal: common.Bool, // #39002
      IsReverseScanOutput: common.Bool, // #39004
      DataGroupOutPutType: DataGroupOutPutMode, // #39006
      IsStarSwipPoint: common.Bool, // #39008
      IsOpenProtection: common.Bool, // #39010
      IsOpenClearBlankLine: common.Bool, // #39012
      IsOpenLowAshCompensation: common.Bool, // #39014
      LowAshCompensationOne: common.UInt8, // #39016
      LowAshCompensationTwo: common.UInt8, // #39022
      PowerOnBrightnessAdjustEn: common.Bool, // #39024
      OpenEMCFunValue: common.UInt8, // #39026
      EnFrameTimeMgt: common.Bool, // #39030
      ReduceHighContrast: common.UInt8, // #39032
      IsChipSUM2117: common.Bool, // #39034
      IsStartDoubleLock: common.Bool, // #39036
      CurrentPosition: common.Int32, // #39038
      CurrentPhase: common.Int32, // #39040
      IsChipSUM2017TD: common.Bool, // #39042
      IsStartDoubleLock2017TD: common.Bool, // #39044
      CurrentPosition2017TD: common.Int32, // #39046
      CurrentPhase2017TD: common.Int32, // #39048
      RPositiveNegativeValue: common.Bool, // #39050
      GPositiveNegativeValue: common.Bool, // #39052
      BPositiveNegativeValue: common.Bool, // #39056
      CabinetInfo: CabinetInfomation, // #39060
      CurrentRange: ChipCfgCurrentRange, // #39068
      EnableEnhanceFirstScan: common.Bool, // #39070
      FirstScanCompensation: common.Int32, // #39072
      OtherScanCompenscation: common.Int32, // #39074
      ChipPropey: ChipBaseExtendPropey, // #39076
      MBI515xDeltaT: common.UInt8, // #39082
      IsOpen5958Exchange: common.Bool, // #39084
      EliminateMode: common.Int32, // #39088
      IrCabinetProp: IrRegularCabinetProperty, // #39090
      FlashPTopology: FlashTopology, // #39092
      Exceed256DataIsValid: common.Bool, // #39094
      IsKillMode: common.Bool, // #39100
      SpecialFrameRate: SpecialFrameRateInfo, // #39102
      LS9960Data, // #39106
      LS9918Data, // #39108
      LS9918orSC6618Flag: common.Int32, // #39110
      LS9929Data, // #39112
      LS9935Data, // #39114
      LS9930Data, // #39116
      LS9929CData, // #39118
      LS9933Data, // #39120
      LS9961Data, // #39122
      LS9926Data, // #39124
      LS9919Data, // #39126
      LS9920Data, // #39128
      LS9917Data, // #39132
      ScanShiftForImageData: common.UInt16, // #39136
      Enable18BitModel: common.Bool, // #39140
      Enable22BitModel: common.Bool, // #39142
      EnableDirectMode: common.Bool, // #39144
      ABCSignalDelayEnable: common.Bool, // #39146
      DESignalDelayEnable: common.Bool, // #39148
      ABCDESignalDelayTime: common.UInt8, // #39150
      AutoOrManual5252ResetSwitch: common.Bool, // #39154
      IntervalDate5252: common.UInt8, // #39178
      ShadowEliminationEnhancedEnable: common.Bool, // #39192
      BlankFinetuning: common.UInt8, // #39194
      ChipIs5124NewFlag: common.UInt8, // #39200
      Driver24BitEn: common.UInt8, // #39202
      RegGroupCnt: common.Int32, // #39204
      RegCgfMode: common.UInt8, // #39206
      DrivedDclkModeContinuation: common.UInt8, // #39208
      DrivedDclkMode: common.UInt8, // #39210
      LatchDclkMode: common.UInt8, // #39212
      FirstGclkScanAdjust: common.UInt8, // #39214
      BadPointEn: common.UInt8, // #39216
      BadPointNum: common.UInt8, // #39218
      DataHighLow: common.Bool, // #39220
      DecodeChipParamExtendProp: DecodeChipParamBase, // #39222
      ChipAutoAdjustRefreshRateParam: ChipAutoAdjustRefreshRateParamBase, // #39224
      CustomGammaInfo, // #39232
      IntegratedRCChip: common.Bool, // #39234
      IsSupportChipAutoRate: common.Bool, // #39236
      IOExtend: common.UInt8, // #39240
      IsSetLowEffectGamma: common.Bool, // #39242
      IsEnableBrightDarkLine: common.Bool, // #39244
      IsEnableTotalGrayScale: common.Bool, // #39246
      IsEnableModuleStandardAdj: common.Bool, // #39248
      IsEnableBlueAndWhite: common.Bool, // #39250
      IsEnablePAM: common.Bool, // #39252
      OddEvenScan: common.UInt8,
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
  ChipPropey?: ChipBaseExtendPropey;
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
}
