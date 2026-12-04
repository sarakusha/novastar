import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipIcn2013DecodeParamBase: t.Type<
  ChipIcn2013DecodeParamBase,
  ChipIcn2013DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #38
      IsNewDecodeType: common.Bool, // #40
    }),
  ],
  'ChipIcn2013DecodeParamBase',
);
/**
 * Codec for {@link ChipIcn2013DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_ICN2013.decompiled.cs:37
 */
export const ChipIcn2013DecodeParam: t.Type<
  ChipIcn2013DecodeParam,
  ChipIcn2013DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipIcn2013DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipIcn2013DecodeParam') })],
  'ChipIcn2013DecodeParam',
);
export interface ChipIcn2013DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipIcn2013DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipIcn2013DecodeParam extends ChipIcn2013DecodeParamBase {
  '@_xsi:type'?: 'ChipIcn2013DecodeParam';
}
export interface ChipIcn2013DecodeParamEncoded extends ChipIcn2013DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipIcn2013DecodeParam';
}
