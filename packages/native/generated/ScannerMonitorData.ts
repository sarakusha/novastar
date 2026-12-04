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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:79003
 */
export const ScannerMonitorData = t.intersection(
  [
    t.type({
      WorkStatus: common.withDefault(WorkStatusType, 'Unknown'), // #79020
      IsMasterCard: common.Bool_true, // #79034
      FanSpeedOfMonitorCardCollection: common.XMLArray(ValueInfo, 'ValueInfo'), // #79036
      VoltageOfMonitorCardCollection: common.XMLArray(ValueInfo, 'ValueInfo'), // #79038
      ModuleInfoList: common.XMLArray(OneModuleInfo, 'OneModuleInfo'),
    }),
    t.partial({
      SenderModuleID: common.UInt16, // #79004
      ScreenIndex: common.UInt8, // #79006
      IsConnectMC: common.Bool, // #79008
      IsConnectHubMC: common.Bool, // #79010
      ScanBdPorpertyInfo: ScanBoardPropertyForMonitor, // #79012
      SBRegionInfo: ScanBoardRegionInfo, // #79016
      MSRvCardStatus: MSRvCardStatusType, // #79018
      MSRvCardWork: MSRvCardWorkType, // #79022
      TemperatureOfScanCard: ValueInfo, // #79024
      HumidityOfScanCard: ValueInfo, // #79026
      VoltageOfScanCard: ValueInfo, // #79028
      TemperatureOfMonitorCard: ValueInfo, // #79030
      HumidityOfMonitorCard: ValueInfo, // #79032
      SmokeWarn: SmokeAlarmInfo, // #79040
      GeneralStatusData: common.UInt8, // #79042
      AnalogInputBytes: common.Base64, // #79044
      ModuleStatusBytes: common.Base64, // #79046
      MonitorDataBytes: common.Base64, // #79048
      MonitorGroupSwapEnable: common.Bool, // #79050
      MonitorGroupData: common.Base64, // #79052
      ScanBordMCUVersionName: t.string, // #79054
      ScanBordFPGAVersionName: t.string, // #79056
      ScanBordMoudId: t.string, // #79058
      ScanBordHardWareID: ValueInfo, // #79060
      MonitorScanBdBackPowerNum: ValueInfo, // #79062
      MonitorScanBdBackPowerDataBytes: common.Base64, // #79064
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
  ScanBordHardWareID?: ValueInfo;
  MonitorScanBdBackPowerNum?: ValueInfo;
}
