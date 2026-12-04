import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipLS9716NDCommonDecodeParamBase: t.Type<
  ChipLS9716NDCommonDecodeParamBase,
  ChipLS9716NDCommonDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
      ShadowEliminationVoltage: common.UInt8, // #44
    }),
  ],
  'ChipLS9716NDCommonDecodeParamBase',
);
/**
 * Codec for {@link ChipLS9716NDCommonDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_LS9716ND_Common.decompiled.cs:35
 */
export const ChipLS9716NDCommonDecodeParam: t.Type<
  ChipLS9716NDCommonDecodeParam,
  ChipLS9716NDCommonDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9716NDCommonDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9716NDCommonDecodeParam') }),
  ],
  'ChipLS9716NDCommonDecodeParam',
);
export interface ChipLS9716NDCommonDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9716NDCommonDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9716NDCommonDecodeParam extends ChipLS9716NDCommonDecodeParamBase {
  '@_xsi:type'?: 'ChipLS9716NDCommonDecodeParam';
}
export interface ChipLS9716NDCommonDecodeParamEncoded extends ChipLS9716NDCommonDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipLS9716NDCommonDecodeParam';
}
