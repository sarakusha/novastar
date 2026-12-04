import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBI5986DecodeParamBase: t.Type<
  ChipMBI5986DecodeParamBase,
  ChipMBI5986DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      EliminateShortCircuitLevel: common.UInt8_0,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #41
      IsNewDecodeType: common.Bool,
    }),
  ],
  'ChipMBI5986DecodeParamBase',
);
/**
 * Codec for {@link ChipMBI5986DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5986.decompiled.cs:38
 */
export const ChipMBI5986DecodeParam: t.Type<
  ChipMBI5986DecodeParam,
  ChipMBI5986DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipMBI5986DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipMBI5986DecodeParam') })],
  'ChipMBI5986DecodeParam',
);
export interface ChipMBI5986DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  EliminateShortCircuitLevel: number;
}
export interface ChipMBI5986DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  EliminateShortCircuitLevel: number;
}
export interface ChipMBI5986DecodeParam extends ChipMBI5986DecodeParamBase {
  '@_xsi:type'?: 'ChipMBI5986DecodeParam';
}
export interface ChipMBI5986DecodeParamEncoded extends ChipMBI5986DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5986DecodeParam';
}
