import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipICND2018NDDecodeParamBase: t.Type<
  ChipICND2018NDDecodeParamBase,
  ChipICND2018NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #36
      IsNewDecodeType: common.Bool, // #38
    }),
  ],
  'ChipICND2018NDDecodeParamBase',
);
/**
 * Codec for {@link ChipICND2018NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_ICN2018ND.decompiled.cs:35
 */
export const ChipICND2018NDDecodeParam: t.Type<
  ChipICND2018NDDecodeParam,
  ChipICND2018NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2018NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2018NDDecodeParam') }),
  ],
  'ChipICND2018NDDecodeParam',
);
export interface ChipICND2018NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipICND2018NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipICND2018NDDecodeParam extends ChipICND2018NDDecodeParamBase {
  '@_xsi:type'?: 'ChipICND2018NDDecodeParam';
}
export interface ChipICND2018NDDecodeParamEncoded extends ChipICND2018NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipICND2018NDDecodeParam';
}
