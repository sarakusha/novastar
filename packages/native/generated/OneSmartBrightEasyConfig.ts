import * as t from 'io-ts';
import { DateFromISOString } from 'io-ts-types';
import * as common from '../lib/common';
import { SmartBrightAdjustType, SmartBrightAdjustTypeEnum } from './SmartBrightAdjustType'; // import
/**
 * Codec for interface {@link OneSmartBrightEasyConfig}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:73226
 */
export const OneSmartBrightEasyConfig = t.intersection(
  [
    t.type({
      IsConfigEnable: common.Bool_true, // #73340
      CustomDayCollection: common.XMLArray(t.string, 'DayOfWeek'),
    }),
    t.partial({
      StartTime: DateFromISOString, // #73262
      ScheduleType: SmartBrightAdjustType, // #73275
      IsColorTemp: common.Bool, // #73288
      ColorTempValue: t.string, // #73301
      BrightPercent: common.Numeric, // #73314
      IsEnableGamma: common.Bool, // #73327
      GammaValue: common.Numeric, // #73353
      IsHasAdjusted: common.Bool,
    }),
  ],
  'OneSmartBrightEasyConfig',
);
export interface OneSmartBrightEasyConfig extends t.TypeOf<typeof OneSmartBrightEasyConfig> {
  ScheduleType?: SmartBrightAdjustTypeEnum;
}
