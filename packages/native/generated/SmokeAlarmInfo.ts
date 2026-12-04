import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SmokeAlarmInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2190
 */
export const SmokeAlarmInfo = t.partial(
  {
    IsValid: common.Bool, // #2191
    IsSmokeAlarm: common.Bool, // #2193
  },
  'SmokeAlarmInfo',
);
export interface SmokeAlarmInfo extends t.TypeOf<typeof SmokeAlarmInfo> {}
