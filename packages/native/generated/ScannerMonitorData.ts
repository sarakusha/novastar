import * as t from 'io-ts';
import * as common from '../lib/common';
import { MSRvCardStatusType, MSRvCardStatusTypeEnum } from './MSRvCardStatusType'; // import
import { MSRvCardWorkType, MSRvCardWorkTypeEnum } from './MSRvCardWorkType'; // import
import { OneModuleInfo } from './OneModuleInfo'; // import
import { ScanBoardPropertyForMonitor } from './ScanBoardPropertyForMonitor'; // import
import { ScanBoardRegionInfo } from './ScanBoardRegionInfo'; // import
import { SmokeAlarmInfo } from './SmokeAlarmInfo'; // import
import { ValueInfo } from './ValueInfo'; // import
import { WorkStatusType, WorkStatusTypeEnum } from './WorkStatusType'; // import
/**
 * Codec for interface {@link ScannerMonitorData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:76067
 */
export const ScannerMonitorData = t.intersection(
  [
    t.type({
      WorkStatus: common.withDefault(WorkStatusType, 'Unknown'), // #76084
      IsMasterCard: common.Bool_true, // #76098
      FanSpeedOfMonitorCardCollection: common.XMLArray(ValueInfo, 'ValueInfo'), // #76100
      VoltageOfMonitorCardCollection: common.XMLArray(ValueInfo, 'ValueInfo'), // #76102
      ModuleInfoList: common.XMLArray(OneModuleInfo, 'OneModuleInfo'),
    }),
    t.partial({
      SenderModuleID: common.UInt16, // #76068
      ScreenIndex: common.UInt8, // #76070
      IsConnectMC: common.Bool, // #76072
      IsConnectHubMC: common.Bool, // #76074
      ScanBdPorpertyInfo: ScanBoardPropertyForMonitor, // #76076
      SBRegionInfo: ScanBoardRegionInfo, // #76080
      MSRvCardStatus: MSRvCardStatusType, // #76082
      MSRvCardWork: MSRvCardWorkType, // #76086
      TemperatureOfScanCard: ValueInfo, // #76088
      HumidityOfScanCard: ValueInfo, // #76090
      VoltageOfScanCard: ValueInfo, // #76092
      TemperatureOfMonitorCard: ValueInfo, // #76094
      HumidityOfMonitorCard: ValueInfo, // #76096
      SmokeWarn: SmokeAlarmInfo, // #76104
      GeneralStatusData: common.UInt8, // #76106
      AnalogInputBytes: common.Base64, // #76108
      ModuleStatusBytes: common.Base64, // #76110
      MonitorDataBytes: common.Base64, // #76112
      MonitorGroupSwapEnable: common.Bool, // #76114
      MonitorGroupData: common.Base64, // #76116
      ScanBordMCUVersionName: t.string, // #76118
      ScanBordFPGAVersionName: t.string, // #76120
      ScanBordMoudId: t.string, // #76122
      MonitorScanBdBackPowerDataBytes: common.Base64, // #76124
      IsRedu: common.Bool,
    }),
  ],
  'ScannerMonitorData',
);
export interface ScannerMonitorData extends t.TypeOf<typeof ScannerMonitorData> {
  ScanBdPorpertyInfo?: ScanBoardPropertyForMonitor;
  SBRegionInfo?: ScanBoardRegionInfo;
  WorkStatus: WorkStatusTypeEnum;
  MSRvCardStatus?: MSRvCardStatusTypeEnum;
  MSRvCardWork?: MSRvCardWorkTypeEnum;
  TemperatureOfScanCard?: ValueInfo;
  HumidityOfScanCard?: ValueInfo;
  VoltageOfScanCard?: ValueInfo;
  TemperatureOfMonitorCard?: ValueInfo;
  HumidityOfMonitorCard?: ValueInfo;
  SmokeWarn?: SmokeAlarmInfo;
}
