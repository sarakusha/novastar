import * as t from 'io-ts';
import { DateFromISOString } from 'io-ts-types';
import * as common from '../lib/common';
import { SmartBrightAdjustType, SmartBrightAdjustTypeEnum } from './SmartBrightAdjustType'; // import
/**
 * Codec for interface {@link OneSmartBrightEasyConfig}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:75851
 */
export const OneSmartBrightEasyConfig = t.intersection(
  [
    t.type({
      IsConfigEnable: common.Bool_true, // #75963
      CustomDayCollection: common.XMLArray(t.string, 'DayOfWeek'),
    }),
    t.partial({
      StartTime: DateFromISOString, // #75885
      ScheduleType: SmartBrightAdjustType, // #75898
      IsColorTemp: common.Bool, // #75911
      ColorTempValue: t.string, // #75924
      BrightPercent: common.Numeric, // #75937
      IsEnableGamma: common.Bool, // #75950
      GammaValue: common.Numeric, // #75976
      IsHasAdjusted: common.Bool,
    }),
  ],
  'OneSmartBrightEasyConfig',
);
export interface OneSmartBrightEasyConfig extends t.TypeOf<typeof OneSmartBrightEasyConfig> {
  ScheduleType?: SmartBrightAdjustTypeEnum;
}
