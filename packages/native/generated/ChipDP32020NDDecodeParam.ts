import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32020NDDecodeParamBase: t.Type<
  ChipDP32020NDDecodeParamBase,
  ChipDP32020NDDecodeParamBaseEncoded,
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
  'ChipDP32020NDDecodeParamBase',
);
/**
 * Codec for {@link ChipDP32020NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32020ND.decompiled.cs:35
 */
export const ChipDP32020NDDecodeParam: t.Type<
  ChipDP32020NDDecodeParam,
  ChipDP32020NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipDP32020NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP32020NDDecodeParam') }),
  ],
  'ChipDP32020NDDecodeParam',
);
export interface ChipDP32020NDDecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32020NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32020NDDecodeParam extends ChipDP32020NDDecodeParamBase {
  '@_xsi:type'?: 'ChipDP32020NDDecodeParam';
}
export interface ChipDP32020NDDecodeParamEncoded extends ChipDP32020NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32020NDDecodeParam';
}
