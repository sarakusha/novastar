import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipFM6565CEAutoRefreshRataParamBase: t.Type<
  ChipFM6565CEAutoRefreshRataParamBase,
  ChipFM6565CEAutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #1227
      ChipLibVersion: common.UInt8, // #1229
      ConfigMode: AutoAdjustFreqConfigMode, // #1231
      AutoAdjustParamAddress: common.UInt32, // #1241
      AutoAdjustParamDataLen: common.Int32, // #1243
    }),
  ],
  'ChipFM6565CEAutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipFM6565CEAutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6565CE.decompiled.cs:1224
 */
export const ChipFM6565CEAutoRefreshRataParam: t.Type<
  ChipFM6565CEAutoRefreshRataParam,
  ChipFM6565CEAutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6565CEAutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6565CEAutoRefreshRataParam') }),
  ],
  'ChipFM6565CEAutoRefreshRataParam',
);
export interface ChipFM6565CEAutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipFM6565CEAutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipFM6565CEAutoRefreshRataParam extends ChipFM6565CEAutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipFM6565CEAutoRefreshRataParam';
}
export interface ChipFM6565CEAutoRefreshRataParamEncoded extends ChipFM6565CEAutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipFM6565CEAutoRefreshRataParam';
}
