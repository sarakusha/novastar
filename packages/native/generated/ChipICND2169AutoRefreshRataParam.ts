import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipICND2169AutoRefreshRataParamBase: t.Type<
  ChipICND2169AutoRefreshRataParamBase,
  ChipICND2169AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #4789
      ChipLibVersion: common.UInt8, // #4799
      ConfigMode: AutoAdjustFreqConfigMode, // #4801
      AutoAdjustParamAddress: common.UInt32, // #4803
      AutoAdjustParamDataLen: common.Int32, // #4811
    }),
  ],
  'ChipICND2169AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipICND2169AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2169.decompiled.cs:4788
 */
export const ChipICND2169AutoRefreshRataParam: t.Type<
  ChipICND2169AutoRefreshRataParam,
  ChipICND2169AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2169AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2169AutoRefreshRataParam') }),
  ],
  'ChipICND2169AutoRefreshRataParam',
);
export interface ChipICND2169AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2169AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2169AutoRefreshRataParam extends ChipICND2169AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipICND2169AutoRefreshRataParam';
}
export interface ChipICND2169AutoRefreshRataParamEncoded extends ChipICND2169AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipICND2169AutoRefreshRataParam';
}
