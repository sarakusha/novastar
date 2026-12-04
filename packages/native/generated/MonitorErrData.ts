import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link MonitorErrData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:76291
 */
export const MonitorErrData = t.partial(
  {
    SBStatusErrCount: common.UInt32, // #76292
    SmokeAlarmCount: common.UInt32, // #76294
    TemperatureAlarmCount: common.UInt32, // #76296
    HumidityAlarmCount: common.UInt32, // #76298
    FanAlarmSwitchCount: common.UInt32, // #76300
    PowerAlarmSwitchCount: common.UInt32, // #76302
    SoketAlarmCount: common.UInt32, // #76304
    BackPowerAlarmCount: common.UInt32, // #76306
    MCStatusErrCount: common.UInt32, // #76308
    GeneralSwitchErrCount: common.UInt32, // #76310
    SenderDviExceptionCnt: common.UInt32, // #76312
    SmartModuleStateErrCount: common.UInt32, // #76314
  },
  'MonitorErrData',
);
export interface MonitorErrData extends t.TypeOf<typeof MonitorErrData> {}
