import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipAutoAdjustRefreshRateParamBase } from './ChipAutoAdjustRefreshRateParamBase'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
export const ChipICND2168AutoRefreshRataParamBase = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #1896
      ChipLibVersion: common.UInt8, // #1906
      ConfigMode: AutoAdjustFreqConfigMode, // #1908
      AutoAdjustParamAddress: common.UInt32, // #1910
      AutoAdjustParamDataLen: common.Int32, // #1918
    }),
  ],
  'ChipICND2168AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipICND2168AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2168.decompiled.cs:1894
 */
export const ChipICND2168AutoRefreshRataParam = t.intersection(
  [
    ChipICND2168AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2168AutoRefreshRataParam') }),
  ],
  'ChipICND2168AutoRefreshRataParam',
);
export interface ChipICND2168AutoRefreshRataParam extends t.TypeOf<
  typeof ChipICND2168AutoRefreshRataParam
> {
  ChipType?: ChipTypeEnum;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
}
