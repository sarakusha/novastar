import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipRT59X2NDDecodeParamBase: t.Type<
  ChipRT59X2NDDecodeParamBase,
  ChipRT59X2NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #30
      IsNewDecodeType: common.Bool, // #32
    }),
  ],
  'ChipRT59X2NDDecodeParamBase',
);
/**
 * Codec for {@link ChipRT59X2NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_RT59X2ND.decompiled.cs:29
 */
export const ChipRT59X2NDDecodeParam: t.Type<
  ChipRT59X2NDDecodeParam,
  ChipRT59X2NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipRT59X2NDDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipRT59X2NDDecodeParam') })],
  'ChipRT59X2NDDecodeParam',
);
export interface ChipRT59X2NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipRT59X2NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipRT59X2NDDecodeParam extends ChipRT59X2NDDecodeParamBase {
  '@_xsi:type'?: 'ChipRT59X2NDDecodeParam';
}
export interface ChipRT59X2NDDecodeParamEncoded extends ChipRT59X2NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipRT59X2NDDecodeParam';
}
