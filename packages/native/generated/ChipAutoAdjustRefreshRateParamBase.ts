import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { SingleRefreshRateParam } from './SingleRefreshRateParam'; // import
/**
 * Codec for interface {@link ChipAutoAdjustRefreshRateParamBase}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:30300
 */
export const ChipAutoAdjustRefreshRateParamBase: t.Type<
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
  unknown
> = t.intersection(
  [
    t.type({
      ChipAutoRefreshRateParamList: common.XMLArray(
        SingleRefreshRateParam,
        'SingleRefreshRateParam',
      ),
    }),
    t.partial({
      ScanCount: common.UInt8, // #30309
      ConfigMode: AutoAdjustFreqConfigMode,
    }),
  ],
  'ChipAutoAdjustRefreshRateParamBase',
);
export interface ChipAutoAdjustRefreshRateParamBase {
  ScanCount?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  ChipAutoRefreshRateParamList: SingleRefreshRateParam[];
}
export interface ChipAutoAdjustRefreshRateParamBaseEncoded {
  ScanCount?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  ChipAutoRefreshRateParamList: t.OutputOf<typeof SingleRefreshRateParam>[];
}
