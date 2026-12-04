import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipVB5628DecodeParamBase: t.Type<
  ChipVB5628DecodeParamBase,
  ChipVB5628DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #37
      IsNewDecodeType: common.Bool, // #39
      EliminateShadowElectricPotentialLevel: common.UInt8, // #41
    }),
  ],
  'ChipVB5628DecodeParamBase',
);
/**
 * Codec for {@link ChipVB5628DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_VB5628.decompiled.cs:36
 */
export const ChipVB5628DecodeParam: t.Type<
  ChipVB5628DecodeParam,
  ChipVB5628DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipVB5628DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipVB5628DecodeParam') })],
  'ChipVB5628DecodeParam',
);
export interface ChipVB5628DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  EliminateShadowElectricPotentialLevel?: number;
}
export interface ChipVB5628DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  EliminateShadowElectricPotentialLevel?: number;
}
export interface ChipVB5628DecodeParam extends ChipVB5628DecodeParamBase {
  '@_xsi:type'?: 'ChipVB5628DecodeParam';
}
export interface ChipVB5628DecodeParamEncoded extends ChipVB5628DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipVB5628DecodeParam';
}
