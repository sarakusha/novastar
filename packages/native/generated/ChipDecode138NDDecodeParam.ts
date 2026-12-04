import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDecode138NDDecodeParamBase: t.Type<
  ChipDecode138NDDecodeParamBase,
  ChipDecode138NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #30
      IsNewDecodeType: common.Bool, // #32
    }),
  ],
  'ChipDecode138NDDecodeParamBase',
);
/**
 * Codec for {@link ChipDecode138NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_Decode138ND.decompiled.cs:29
 */
export const ChipDecode138NDDecodeParam: t.Type<
  ChipDecode138NDDecodeParam,
  ChipDecode138NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipDecode138NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipDecode138NDDecodeParam') }),
  ],
  'ChipDecode138NDDecodeParam',
);
export interface ChipDecode138NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipDecode138NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipDecode138NDDecodeParam extends ChipDecode138NDDecodeParamBase {
  '@_xsi:type'?: 'ChipDecode138NDDecodeParam';
}
export interface ChipDecode138NDDecodeParamEncoded extends ChipDecode138NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDecode138NDDecodeParam';
}
