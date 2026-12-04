import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipMBI5850AutoRefreshRataParamBase: t.Type<
  ChipMBI5850AutoRefreshRataParamBase,
  ChipMBI5850AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #45
      ChipLibVersion: common.UInt8, // #47
      ConfigMode: AutoAdjustFreqConfigMode, // #49
      AutoAdjustParamAddress: common.UInt32, // #59
      AutoAdjustParamDataLen: common.Int32, // #61
    }),
  ],
  'ChipMBI5850AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipMBI5850AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5850.decompiled.cs:44
 */
export const ChipMBI5850AutoRefreshRataParam: t.Type<
  ChipMBI5850AutoRefreshRataParam,
  ChipMBI5850AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5850AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5850AutoRefreshRataParam') }),
  ],
  'ChipMBI5850AutoRefreshRataParam',
);
export interface ChipMBI5850AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipMBI5850AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipMBI5850AutoRefreshRataParam extends ChipMBI5850AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipMBI5850AutoRefreshRataParam';
}
export interface ChipMBI5850AutoRefreshRataParamEncoded extends ChipMBI5850AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5850AutoRefreshRataParam';
}
