import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipSM5368DecodeParamBase: t.Type<
  ChipSM5368DecodeParamBase,
  ChipSM5368DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.withDefault(common.UInt8, 40),
    }),
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #50
      ShadowEliminationVoltage: common.UInt8,
    }),
  ],
  'ChipSM5368DecodeParamBase',
);
/**
 * Codec for {@link ChipSM5368DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_SM5368.decompiled.cs:37
 */
export const ChipSM5368DecodeParam: t.Type<
  ChipSM5368DecodeParam,
  ChipSM5368DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipSM5368DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipSM5368DecodeParam') })],
  'ChipSM5368DecodeParam',
);
export interface ChipSM5368DecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipSM5368DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
}
export interface ChipSM5368DecodeParam extends ChipSM5368DecodeParamBase {
  '@_xsi:type'?: 'ChipSM5368DecodeParam';
}
export interface ChipSM5368DecodeParamEncoded extends ChipSM5368DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipSM5368DecodeParam';
}
