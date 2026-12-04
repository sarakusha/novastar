import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipTA5013DecodeParamBase: t.Type<
  ChipTA5013DecodeParamBase,
  ChipTA5013DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_8,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #50
      ShadowEliminationPotentialLevel: common.Int32,
    }),
  ],
  'ChipTA5013DecodeParamBase',
);
/**
 * Codec for {@link ChipTA5013DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_TA5013.decompiled.cs:37
 */
export const ChipTA5013DecodeParam: t.Type<
  ChipTA5013DecodeParam,
  ChipTA5013DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipTA5013DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipTA5013DecodeParam') })],
  'ChipTA5013DecodeParam',
);
export interface ChipTA5013DecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel?: number;
}
export interface ChipTA5013DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel?: number;
}
export interface ChipTA5013DecodeParam extends ChipTA5013DecodeParamBase {
  '@_xsi:type'?: 'ChipTA5013DecodeParam';
}
export interface ChipTA5013DecodeParamEncoded extends ChipTA5013DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipTA5013DecodeParam';
}
