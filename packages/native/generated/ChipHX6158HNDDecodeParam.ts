import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipHX6158HNDDecodeParamBase: t.Type<
  ChipHX6158HNDDecodeParamBase,
  ChipHX6158HNDDecodeParamBaseEncoded,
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
  'ChipHX6158HNDDecodeParamBase',
);
/**
 * Codec for {@link ChipHX6158HNDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_HX6158HND.decompiled.cs:328
 */
export const ChipHX6158HNDDecodeParam: t.Type<
  ChipHX6158HNDDecodeParam,
  ChipHX6158HNDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipHX6158HNDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX6158HNDDecodeParam') }),
  ],
  'ChipHX6158HNDDecodeParam',
);
export interface ChipHX6158HNDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6158HNDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6158HNDDecodeParam extends ChipHX6158HNDDecodeParamBase {
  '@_xsi:type'?: 'ChipHX6158HNDDecodeParam';
}
export interface ChipHX6158HNDDecodeParamEncoded extends ChipHX6158HNDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipHX6158HNDDecodeParam';
}
