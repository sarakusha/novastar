import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipHX6158HDecodeParamBase: t.Type<
  ChipHX6158HDecodeParamBase,
  ChipHX6158HDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      ShadowEliminationPotentialLevel: common.UInt8_4, // #405
      ShadowEliminationEnhancedEnable: common.Bool_true,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #393
      IsNewDecodeType: common.Bool,
    }),
  ],
  'ChipHX6158HDecodeParamBase',
);
/**
 * Codec for {@link ChipHX6158HDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_HX6158H.decompiled.cs:388
 */
export const ChipHX6158HDecodeParam: t.Type<
  ChipHX6158HDecodeParam,
  ChipHX6158HDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipHX6158HDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipHX6158HDecodeParam') })],
  'ChipHX6158HDecodeParam',
);
export interface ChipHX6158HDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6158HDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6158HDecodeParam extends ChipHX6158HDecodeParamBase {
  '@_xsi:type'?: 'ChipHX6158HDecodeParam';
}
export interface ChipHX6158HDecodeParamEncoded extends ChipHX6158HDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipHX6158HDecodeParam';
}
