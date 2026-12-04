import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipLS9716CommonDecodeParamBase: t.Type<
  ChipLS9716CommonDecodeParamBase,
  ChipLS9716CommonDecodeParamBaseEncoded,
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
  'ChipLS9716CommonDecodeParamBase',
);
/**
 * Codec for {@link ChipLS9716CommonDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_LS9716_Common.decompiled.cs:34
 */
export const ChipLS9716CommonDecodeParam: t.Type<
  ChipLS9716CommonDecodeParam,
  ChipLS9716CommonDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipLS9716CommonDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS9716CommonDecodeParam') }),
  ],
  'ChipLS9716CommonDecodeParam',
);
export interface ChipLS9716CommonDecodeParamBase extends DecodeChipParamBase {
  Register: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9716CommonDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Register: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipLS9716CommonDecodeParam extends ChipLS9716CommonDecodeParamBase {
  '@_xsi:type'?: 'ChipLS9716CommonDecodeParam';
}
export interface ChipLS9716CommonDecodeParamEncoded extends ChipLS9716CommonDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipLS9716CommonDecodeParam';
}
