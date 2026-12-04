import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipHX6258HNDDecodeParamBase: t.Type<
  ChipHX6258HNDDecodeParamBase,
  ChipHX6258HNDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      ShadowEliminationPotentialLevel: common.UInt8_4, // #345
      ShadowEliminationEnhancedEnable: common.Bool_true,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #333
      IsNewDecodeType: common.Bool,
    }),
  ],
  'ChipHX6258HNDDecodeParamBase',
);
/**
 * Codec for {@link ChipHX6258HNDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_HX6258HND.decompiled.cs:328
 */
export const ChipHX6258HNDDecodeParam: t.Type<
  ChipHX6258HNDDecodeParam,
  ChipHX6258HNDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipHX6258HNDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX6258HNDDecodeParam') }),
  ],
  'ChipHX6258HNDDecodeParam',
);
export interface ChipHX6258HNDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6258HNDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6258HNDDecodeParam extends ChipHX6258HNDDecodeParamBase {
  '@_xsi:type'?: 'ChipHX6258HNDDecodeParam';
}
export interface ChipHX6258HNDDecodeParamEncoded extends ChipHX6258HNDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipHX6258HNDDecodeParam';
}
