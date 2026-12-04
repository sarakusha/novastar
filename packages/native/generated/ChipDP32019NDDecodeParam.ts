import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32019NDDecodeParamBase: t.Type<
  ChipDP32019NDDecodeParamBase,
  ChipDP32019NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_8,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
      BlankVoltage: common.UInt8, // #44
      BlankPattern: common.Bool,
    }),
  ],
  'ChipDP32019NDDecodeParamBase',
);
/**
 * Codec for {@link ChipDP32019NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32019ND.decompiled.cs:35
 */
export const ChipDP32019NDDecodeParam: t.Type<
  ChipDP32019NDDecodeParam,
  ChipDP32019NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipDP32019NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP32019NDDecodeParam') }),
  ],
  'ChipDP32019NDDecodeParam',
);
export interface ChipDP32019NDDecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32019NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32019NDDecodeParam extends ChipDP32019NDDecodeParamBase {
  '@_xsi:type'?: 'ChipDP32019NDDecodeParam';
}
export interface ChipDP32019NDDecodeParamEncoded extends ChipDP32019NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32019NDDecodeParam';
}
