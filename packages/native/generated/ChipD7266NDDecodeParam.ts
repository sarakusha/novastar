import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipD7266NDDecodeParamBase: t.Type<
  ChipD7266NDDecodeParamBase,
  ChipD7266NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      ShadowEliminationPotentialLevel: common.UInt8_4, // #311
      NumOfICsInSeries: common.UInt8_1,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #286
      IsNewDecodeType: common.Bool, // #298
      RepeatDecodingEnable: common.Bool,
    }),
  ],
  'ChipD7266NDDecodeParamBase',
);
/**
 * Codec for {@link ChipD7266NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_D7266ND.decompiled.cs:279
 */
export const ChipD7266NDDecodeParam: t.Type<
  ChipD7266NDDecodeParam,
  ChipD7266NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipD7266NDDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipD7266NDDecodeParam') })],
  'ChipD7266NDDecodeParam',
);
export interface ChipD7266NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries: number;
}
export interface ChipD7266NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationPotentialLevel: number;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries: number;
}
export interface ChipD7266NDDecodeParam extends ChipD7266NDDecodeParamBase {
  '@_xsi:type'?: 'ChipD7266NDDecodeParam';
}
export interface ChipD7266NDDecodeParamEncoded extends ChipD7266NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipD7266NDDecodeParam';
}
