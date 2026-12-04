import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipLS9708CommonDecodeParamBase: t.Type<
  ChipLS9708CommonDecodeParamBase,
  ChipLS9708CommonDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Register: common.UInt8_12,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
      ShadowEliminationVoltage: common.UInt8,
    }),
  ],
  'ChipLS9708CommonDecodeParamBase',
);
/**
 * Codec for {@link ChipLS9708CommonDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_LS9708_Common.decompiled.cs:37
 */
export const ChipLS9708CommonDecodeParam: t.Type<
  ChipLS9708CommonDecodeParam,
  ChipLS9708CommonDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9708CommonDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9708CommonDecodeParam') }),
  ],
  'ChipLS9708CommonDecodeParam',
);
export interface ChipLS9708CommonDecodeParamBase extends DecodeChipParamBase {
  Register: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9708CommonDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Register: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9708CommonDecodeParam extends ChipLS9708CommonDecodeParamBase {
  '@_xsi:type'?: 'ChipLS9708CommonDecodeParam';
}
export interface ChipLS9708CommonDecodeParamEncoded extends ChipLS9708CommonDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipLS9708CommonDecodeParam';
}
