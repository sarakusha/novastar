import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipICND2165AutoRefreshRataParamBase: t.Type<
  ChipICND2165AutoRefreshRataParamBase,
  ChipICND2165AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #3796
      ChipLibVersion: common.UInt8, // #3806
      ConfigMode: AutoAdjustFreqConfigMode, // #3808
      AutoAdjustParamAddress: common.UInt32, // #3810
      AutoAdjustParamDataLen: common.Int32, // #3818
    }),
  ],
  'ChipICND2165AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipICND2165AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2165.decompiled.cs:3794
 */
export const ChipICND2165AutoRefreshRataParam: t.Type<
  ChipICND2165AutoRefreshRataParam,
  ChipICND2165AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2165AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2165AutoRefreshRataParam') }),
  ],
  'ChipICND2165AutoRefreshRataParam',
);
export interface ChipICND2165AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2165AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2165AutoRefreshRataParam extends ChipICND2165AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipICND2165AutoRefreshRataParam';
}
export interface ChipICND2165AutoRefreshRataParamEncoded extends ChipICND2165AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipICND2165AutoRefreshRataParam';
}
