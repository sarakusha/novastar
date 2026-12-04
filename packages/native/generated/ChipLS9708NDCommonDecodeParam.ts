import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipLS9708NDCommonDecodeParamBase: t.Type<
  ChipLS9708NDCommonDecodeParamBase,
  ChipLS9708NDCommonDecodeParamBaseEncoded,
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
  'ChipLS9708NDCommonDecodeParamBase',
);
/**
 * Codec for {@link ChipLS9708NDCommonDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_LS9708ND_Common.decompiled.cs:35
 */
export const ChipLS9708NDCommonDecodeParam: t.Type<
  ChipLS9708NDCommonDecodeParam,
  ChipLS9708NDCommonDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9708NDCommonDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9708NDCommonDecodeParam') }),
  ],
  'ChipLS9708NDCommonDecodeParam',
);
export interface ChipLS9708NDCommonDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9708NDCommonDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9708NDCommonDecodeParam extends ChipLS9708NDCommonDecodeParamBase {
  '@_xsi:type'?: 'ChipLS9708NDCommonDecodeParam';
}
export interface ChipLS9708NDCommonDecodeParamEncoded extends ChipLS9708NDCommonDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipLS9708NDCommonDecodeParam';
}
