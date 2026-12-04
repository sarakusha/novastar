import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipSCL8080AutoRefreshRataParamBase: t.Type<
  ChipSCL8080AutoRefreshRataParamBase,
  ChipSCL8080AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #44
      ChipLibVersion: common.UInt8, // #46
      ConfigMode: AutoAdjustFreqConfigMode, // #48
      AutoAdjustParamAddress: common.UInt32, // #58
      AutoAdjustParamDataLen: common.Int32, // #60
    }),
  ],
  'ChipSCL8080AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipSCL8080AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSCL8080.decompiled.cs:43
 */
export const ChipSCL8080AutoRefreshRataParam: t.Type<
  ChipSCL8080AutoRefreshRataParam,
  ChipSCL8080AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipSCL8080AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8080AutoRefreshRataParam') }),
  ],
  'ChipSCL8080AutoRefreshRataParam',
);
export interface ChipSCL8080AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipSCL8080AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipSCL8080AutoRefreshRataParam extends ChipSCL8080AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipSCL8080AutoRefreshRataParam';
}
export interface ChipSCL8080AutoRefreshRataParamEncoded extends ChipSCL8080AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipSCL8080AutoRefreshRataParam';
}
