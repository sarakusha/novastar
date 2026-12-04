import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32019DecodeParamBase: t.Type<
  ChipDP32019DecodeParamBase,
  ChipDP32019DecodeParamBaseEncoded,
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
  'ChipDP32019DecodeParamBase',
);
/**
 * Codec for {@link ChipDP32019DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32019.decompiled.cs:37
 */
export const ChipDP32019DecodeParam: t.Type<
  ChipDP32019DecodeParam,
  ChipDP32019DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipDP32019DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipDP32019DecodeParam') })],
  'ChipDP32019DecodeParam',
);
export interface ChipDP32019DecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32019DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankVoltage?: number;
  BlankPattern?: boolean;
}
export interface ChipDP32019DecodeParam extends ChipDP32019DecodeParamBase {
  '@_xsi:type'?: 'ChipDP32019DecodeParam';
}
export interface ChipDP32019DecodeParamEncoded extends ChipDP32019DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32019DecodeParam';
}
