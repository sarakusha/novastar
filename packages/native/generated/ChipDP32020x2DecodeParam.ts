import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32020x2DecodeParamBase: t.Type<
  ChipDP32020x2DecodeParamBase,
  ChipDP32020x2DecodeParamBaseEncoded,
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
  'ChipDP32020x2DecodeParamBase',
);
/**
 * Codec for {@link ChipDP32020x2DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32020x2.decompiled.cs:35
 */
export const ChipDP32020x2DecodeParam: t.Type<
  ChipDP32020x2DecodeParam,
  ChipDP32020x2DecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipDP32020x2DecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP32020x2DecodeParam') }),
  ],
  'ChipDP32020x2DecodeParam',
);
export interface ChipDP32020x2DecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32020x2DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32020x2DecodeParam extends ChipDP32020x2DecodeParamBase {
  '@_xsi:type'?: 'ChipDP32020x2DecodeParam';
}
export interface ChipDP32020x2DecodeParamEncoded extends ChipDP32020x2DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32020x2DecodeParam';
}
