import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipICND2013NDDecodeParamBase: t.Type<
  ChipICND2013NDDecodeParamBase,
  ChipICND2013NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #36
      IsNewDecodeType: common.Bool, // #38
    }),
  ],
  'ChipICND2013NDDecodeParamBase',
);
/**
 * Codec for {@link ChipICND2013NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_ICND2013ND.decompiled.cs:35
 */
export const ChipICND2013NDDecodeParam: t.Type<
  ChipICND2013NDDecodeParam,
  ChipICND2013NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2013NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2013NDDecodeParam') }),
  ],
  'ChipICND2013NDDecodeParam',
);
export interface ChipICND2013NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipICND2013NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipICND2013NDDecodeParam extends ChipICND2013NDDecodeParamBase {
  '@_xsi:type'?: 'ChipICND2013NDDecodeParam';
}
export interface ChipICND2013NDDecodeParamEncoded extends ChipICND2013NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipICND2013NDDecodeParam';
}
