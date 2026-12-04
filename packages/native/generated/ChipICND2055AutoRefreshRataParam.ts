import * as t from 'io-ts';
import * as common from '../lib/common';
import { AutoAdjustFreqConfigMode, AutoAdjustFreqConfigModeEnum } from './AutoAdjustFreqConfigMode'; // import
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import {
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
} from './ChipAutoAdjustRefreshRateParamBase';
export const ChipICND2055AutoRefreshRataParamBase: t.Type<
  ChipICND2055AutoRefreshRataParamBase,
  ChipICND2055AutoRefreshRataParamBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipAutoAdjustRefreshRateParamBase,
    t.partial({
      ChipType, // #90
      ChipLibVersion: common.UInt8, // #92
      ConfigMode: AutoAdjustFreqConfigMode, // #94
      AutoAdjustParamAddress: common.UInt32, // #104
      AutoAdjustParamDataLen: common.Int32, // #106
    }),
  ],
  'ChipICND2055AutoRefreshRataParamBase',
);
/**
 * Codec for {@link ChipICND2055AutoRefreshRataParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2055.decompiled.cs:87
 */
export const ChipICND2055AutoRefreshRataParam: t.Type<
  ChipICND2055AutoRefreshRataParam,
  ChipICND2055AutoRefreshRataParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2055AutoRefreshRataParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2055AutoRefreshRataParam') }),
  ],
  'ChipICND2055AutoRefreshRataParam',
);
export interface ChipICND2055AutoRefreshRataParamBase extends ChipAutoAdjustRefreshRateParamBase {
  ChipType?: ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2055AutoRefreshRataParamBaseEncoded extends ChipAutoAdjustRefreshRateParamBaseEncoded {
  ChipType?: keyof typeof ChipTypeEnum;
  ChipLibVersion?: number;
  ConfigMode?: keyof typeof AutoAdjustFreqConfigModeEnum;
  AutoAdjustParamAddress?: number;
  AutoAdjustParamDataLen?: number;
}
export interface ChipICND2055AutoRefreshRataParam extends ChipICND2055AutoRefreshRataParamBase {
  '@_xsi:type'?: 'ChipICND2055AutoRefreshRataParam';
}
export interface ChipICND2055AutoRefreshRataParamEncoded extends ChipICND2055AutoRefreshRataParamBaseEncoded {
  '@_xsi:type'?: 'ChipICND2055AutoRefreshRataParam';
}
