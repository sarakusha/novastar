import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBI5981DecodeParamBase: t.Type<
  ChipMBI5981DecodeParamBase,
  ChipMBI5981DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      GhostEliminationLevel: common.UInt8_7,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #258
      IsNewDecodeType: common.Bool,
    }),
  ],
  'ChipMBI5981DecodeParamBase',
);
/**
 * Codec for {@link ChipMBI5981DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5981.decompiled.cs:255
 */
export const ChipMBI5981DecodeParam: t.Type<
  ChipMBI5981DecodeParam,
  ChipMBI5981DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipMBI5981DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipMBI5981DecodeParam') })],
  'ChipMBI5981DecodeParam',
);
export interface ChipMBI5981DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  GhostEliminationLevel: number;
}
export interface ChipMBI5981DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  GhostEliminationLevel: number;
}
export interface ChipMBI5981DecodeParam extends ChipMBI5981DecodeParamBase {
  '@_xsi:type'?: 'ChipMBI5981DecodeParam';
}
export interface ChipMBI5981DecodeParamEncoded extends ChipMBI5981DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5981DecodeParam';
}
