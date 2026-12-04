import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipICN2065AutoRefreshRataParamBase: t.Type<
  ChipICN2065AutoRefreshRataParamBase,
  ChipICN2065AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #49
      ChipLibVersion: common.UInt8, // #51
      ConfigMode: AutoAdjustFreqConfigMode, // #53
      AutoAdjustParamAddress: common.UInt32, // #63
      AutoAdjustParamDataLen: common.Int32, // #65
    }),
  ],
  'ChipICN2065AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipICN2065AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2065.decompiled.cs:46
 */
export const ChipICN2065AutoRefreshRataParam: t.Type<
  ChipICN2065AutoRefreshRataParam,
  ChipICN2065AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2065AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2065AutoRefreshRataParam') }),
  ],
  'ChipICN2065AutoRefreshRataParam',
);
export interface ChipICN2065AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICN2065AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICN2065AutoRefreshRataParam extends ChipICN2065AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipICN2065AutoRefreshRataParam';
}
export interface ChipICN2065AutoRefreshRataParamEncoded extends ChipICN2065AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipICN2065AutoRefreshRataParam';
}
