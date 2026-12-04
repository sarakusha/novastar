import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32020DecodeParamBase: t.Type<
  ChipDP32020DecodeParamBase,
  ChipDP32020DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_8,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #50
      BlankVoltage: common.UInt8, // #52
      BlankPattern: common.Bool,
    }),
  ],
  'ChipDP32020DecodeParamBase',
);
/**
 * Codec for {@link ChipDP32020DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32020.decompiled.cs:34
 */
export const ChipDP32020DecodeParam: t.Type<
  ChipDP32020DecodeParam,
  ChipDP32020DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipDP32020DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipDP32020DecodeParam') })],
  'ChipDP32020DecodeParam',
);
export interface ChipDP32020DecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32020DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32020DecodeParam extends ChipDP32020DecodeParamBase {
  '@_xsi:type'?: 'ChipDP32020DecodeParam';
}
export interface ChipDP32020DecodeParamEncoded extends ChipDP32020DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32020DecodeParam';
}
