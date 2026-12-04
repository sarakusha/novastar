import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqType, AutoAdjustFreqTypeEnum } from './AutoAdjustFreqType'; // import
import { ChipBaseExtendPropey } from './unions/ChipBaseExtendPropey'; // import
/**
 * Codec for interface {@link SingleRefreshRateParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:31903
 */
export const SingleRefreshRateParam = t.partial(
  {
    AutoAdjustFreqType, // #31904
    RefreshRateParam: ChipBaseExtendPropey, // #31906
    IsConfigCurrentField: common.Bool, // #31908
  },
  'SingleRefreshRateParam',
);
export interface SingleRefreshRateParam extends t.TypeOf<typeof SingleRefreshRateParam> {
  AutoAdjustFreqType?: AutoAdjustFreqTypeEnum;
  RefreshRateParam?: ChipBaseExtendPropey;
}
