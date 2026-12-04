import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipICND2168AutoRefreshRataParamBase: t.Type<
  ChipICND2168AutoRefreshRataParamBase,
  ChipICND2168AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipICND2168AutoRefreshRataParam: t.Type<
  ChipICND2168AutoRefreshRataParam,
  ChipICND2168AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2168AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2168AutoRefreshRataParam') }),
  ],
  'ChipICND2168AutoRefreshRataParam',
);
export interface ChipICND2168AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2168AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2168AutoRefreshRataParam extends ChipICND2168AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipICND2168AutoRefreshRataParam';
}
export interface ChipICND2168AutoRefreshRataParamEncoded extends ChipICND2168AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipICND2168AutoRefreshRataParam';
}
