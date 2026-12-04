import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link MonitorErrData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:79246
 */
export const MonitorErrData = t.partial(
  {
    SBStatusErrCount: common.UInt32, // #79247
    SmokeAlarmCount: common.UInt32, // #79249
    TemperatureAlarmCount: common.UInt32, // #79251
    HumidityAlarmCount: common.UInt32, // #79253
    FanAlarmSwitchCount: common.UInt32, // #79255
    PowerAlarmSwitchCount: common.UInt32, // #79257
    SoketAlarmCount: common.UInt32, // #79259
    BackPowerAlarmCount: common.UInt32, // #79261
    MCStatusErrCount: common.UInt32, // #79263
    GeneralSwitchErrCount: common.UInt32, // #79265
    SenderDviExceptionCnt: common.UInt32, // #79267
    SmartModuleStateErrCount: common.UInt32, // #79269
  },
  'MonitorErrData',
);
export interface MonitorErrData extends t.TypeOf<typeof MonitorErrData> {}
