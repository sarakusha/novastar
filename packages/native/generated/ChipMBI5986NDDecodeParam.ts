import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBI5986NDDecodeParamBase: t.Type<
  ChipMBI5986NDDecodeParamBase,
  ChipMBI5986NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
      EliminateShortCircuitLevel: common.Int32, // #44
      RepeatDecodingEnable: common.Bool, // #58
      NumOfICsInSeries: common.UInt8, // #60
    }),
  ],
  'ChipMBI5986NDDecodeParamBase',
);
/**
 * Codec for {@link ChipMBI5986NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5986ND.decompiled.cs:35
 */
export const ChipMBI5986NDDecodeParam: t.Type<
  ChipMBI5986NDDecodeParam,
  ChipMBI5986NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5986NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5986NDDecodeParam') }),
  ],
  'ChipMBI5986NDDecodeParam',
);
export interface ChipMBI5986NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  EliminateShortCircuitLevel?: number;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipMBI5986NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  EliminateShortCircuitLevel?: number;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipMBI5986NDDecodeParam extends ChipMBI5986NDDecodeParamBase {
  '@_xsi:type'?: 'ChipMBI5986NDDecodeParam';
}
export interface ChipMBI5986NDDecodeParamEncoded extends ChipMBI5986NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5986NDDecodeParam';
}
