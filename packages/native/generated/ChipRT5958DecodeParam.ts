import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipRT5958DecodeParamBase: t.Type<
  ChipRT5958DecodeParamBase,
  ChipRT5958DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #39
      IsNewDecodeType: common.Bool, // #41
    }),
  ],
  'ChipRT5958DecodeParamBase',
);
/**
 * Codec for {@link ChipRT5958DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_RT5958.decompiled.cs:35
 */
export const ChipRT5958DecodeParam: t.Type<
  ChipRT5958DecodeParam,
  ChipRT5958DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipRT5958DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipRT5958DecodeParam') })],
  'ChipRT5958DecodeParam',
);
export interface ChipRT5958DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipRT5958DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipRT5958DecodeParam extends ChipRT5958DecodeParamBase {
  '@_xsi:type'?: 'ChipRT5958DecodeParam';
}
export interface ChipRT5958DecodeParamEncoded extends ChipRT5958DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipRT5958DecodeParam';
}
