import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipRT5958NDDecodeParamBase: t.Type<
  ChipRT5958NDDecodeParamBase,
  ChipRT5958NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #41
      IsNewDecodeType: common.Bool, // #43
    }),
  ],
  'ChipRT5958NDDecodeParamBase',
);
/**
 * Codec for {@link ChipRT5958NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_RT5958ND.decompiled.cs:40
 */
export const ChipRT5958NDDecodeParam: t.Type<
  ChipRT5958NDDecodeParam,
  ChipRT5958NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipRT5958NDDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipRT5958NDDecodeParam') })],
  'ChipRT5958NDDecodeParam',
);
export interface ChipRT5958NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipRT5958NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipRT5958NDDecodeParam extends ChipRT5958NDDecodeParamBase {
  '@_xsi:type'?: 'ChipRT5958NDDecodeParam';
}
export interface ChipRT5958NDDecodeParamEncoded extends ChipRT5958NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipRT5958NDDecodeParam';
}
