import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipFM7519NDDecodeParamBase: t.Type<
  ChipFM7519NDDecodeParamBase,
  ChipFM7519NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_10,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #41
      IsNewDecodeType: common.Bool, // #53
      BlankVoltage: common.UInt8, // #55
      BlankMoudle: common.UInt8, // #67
      ShadowEliminationEnhancedEnable: common.Bool, // #79
      RepeatDecodingEnable: common.Bool, // #91
      NumOfICsInSeries: common.UInt8,
    }),
  ],
  'ChipFM7519NDDecodeParamBase',
);
/**
 * Codec for {@link ChipFM7519NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_FM7519ND.decompiled.cs:38
 */
export const ChipFM7519NDDecodeParam: t.Type<
  ChipFM7519NDDecodeParam,
  ChipFM7519NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipFM7519NDDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipFM7519NDDecodeParam') })],
  'ChipFM7519NDDecodeParam',
);
export interface ChipFM7519NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  ShadowEliminationEnhancedEnable?: boolean;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipFM7519NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  ShadowEliminationEnhancedEnable?: boolean;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipFM7519NDDecodeParam extends ChipFM7519NDDecodeParamBase {
  '@_xsi:type'?: 'ChipFM7519NDDecodeParam';
}
export interface ChipFM7519NDDecodeParamEncoded extends ChipFM7519NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipFM7519NDDecodeParam';
}
