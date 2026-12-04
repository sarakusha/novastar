import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBI5981NDDecodeParamBase: t.Type<
  ChipMBI5981NDDecodeParamBase,
  ChipMBI5981NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
      GhostEliminationLevel: common.Int32, // #44
      RepeatDecodingEnable: common.Bool, // #58
      NumOfICsInSeries: common.UInt8, // #60
    }),
  ],
  'ChipMBI5981NDDecodeParamBase',
);
/**
 * Codec for {@link ChipMBI5981NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5981ND.decompiled.cs:35
 */
export const ChipMBI5981NDDecodeParam: t.Type<
  ChipMBI5981NDDecodeParam,
  ChipMBI5981NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5981NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5981NDDecodeParam') }),
  ],
  'ChipMBI5981NDDecodeParam',
);
export interface ChipMBI5981NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  GhostEliminationLevel?: number;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipMBI5981NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  GhostEliminationLevel?: number;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipMBI5981NDDecodeParam extends ChipMBI5981NDDecodeParamBase {
  '@_xsi:type'?: 'ChipMBI5981NDDecodeParam';
}
export interface ChipMBI5981NDDecodeParamEncoded extends ChipMBI5981NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5981NDDecodeParam';
}
