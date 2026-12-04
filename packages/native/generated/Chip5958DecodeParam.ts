import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const Chip5958DecodeParamBase: t.Type<
  Chip5958DecodeParamBase,
  Chip5958DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
    }),
  ],
  'Chip5958DecodeParamBase',
);
/**
 * Codec for {@link Chip5958DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_5958.decompiled.cs:39
 */
export const Chip5958DecodeParam: t.Type<Chip5958DecodeParam, Chip5958DecodeParamEncoded, unknown> =
  t.intersection(
    [Chip5958DecodeParamBase, t.partial({ '@_xsi:type': t.literal('Chip5958DecodeParam') })],
    'Chip5958DecodeParam',
  );
export interface Chip5958DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface Chip5958DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface Chip5958DecodeParam extends Chip5958DecodeParamBase {
  '@_xsi:type'?: 'Chip5958DecodeParam';
}
export interface Chip5958DecodeParamEncoded extends Chip5958DecodeParamBaseEncoded {
  '@_xsi:type'?: 'Chip5958DecodeParam';
}
