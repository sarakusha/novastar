import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipHX6158HNEWNDDecodeParamBase: t.Type<
  ChipHX6158HNEWNDDecodeParamBase,
  ChipHX6158HNEWNDDecodeParamBaseEncoded,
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
  'ChipHX6158HNEWNDDecodeParamBase',
);
/**
 * Codec for {@link ChipHX6158HNEWNDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_HX6158HNEWND.decompiled.cs:328
 */
export const ChipHX6158HNEWNDDecodeParam: t.Type<
  ChipHX6158HNEWNDDecodeParam,
  ChipHX6158HNEWNDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipHX6158HNEWNDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX6158HNEWNDDecodeParam') }),
  ],
  'ChipHX6158HNEWNDDecodeParam',
);
export interface ChipHX6158HNEWNDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6158HNEWNDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  ShadowEliminationEnhancedEnable: boolean;
}
export interface ChipHX6158HNEWNDDecodeParam extends ChipHX6158HNEWNDDecodeParamBase {
  '@_xsi:type'?: 'ChipHX6158HNEWNDDecodeParam';
}
export interface ChipHX6158HNEWNDDecodeParamEncoded extends ChipHX6158HNEWNDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipHX6158HNEWNDDecodeParam';
}
