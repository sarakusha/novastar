import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipHX6016NDDecodeParamBase: t.Type<
  ChipHX6016NDDecodeParamBase,
  ChipHX6016NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_15,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #38
      IsNewDecodeType: common.Bool, // #50
      ShadowEliminationLevel: common.UInt8,
    }),
  ],
  'ChipHX6016NDDecodeParamBase',
);
/**
 * Codec for {@link ChipHX6016NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_HX6016ND.decompiled.cs:37
 */
export const ChipHX6016NDDecodeParam: t.Type<
  ChipHX6016NDDecodeParam,
  ChipHX6016NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipHX6016NDDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipHX6016NDDecodeParam') })],
  'ChipHX6016NDDecodeParam',
);
export interface ChipHX6016NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  ShadowEliminationLevel?: number;
}
export interface ChipHX6016NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  ShadowEliminationLevel?: number;
}
export interface ChipHX6016NDDecodeParam extends ChipHX6016NDDecodeParamBase {
  '@_xsi:type'?: 'ChipHX6016NDDecodeParam';
}
export interface ChipHX6016NDDecodeParamEncoded extends ChipHX6016NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipHX6016NDDecodeParam';
}
