import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipHX6016DecodeParamBase: t.Type<
  ChipHX6016DecodeParamBase,
  ChipHX6016DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_15,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #38
      IsNewDecodeType: common.Bool, // #50
      BlankVoltageLevel: common.UInt8,
    }),
  ],
  'ChipHX6016DecodeParamBase',
);
/**
 * Codec for {@link ChipHX6016DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_HX6016.decompiled.cs:37
 */
export const ChipHX6016DecodeParam: t.Type<
  ChipHX6016DecodeParam,
  ChipHX6016DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipHX6016DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipHX6016DecodeParam') })],
  'ChipHX6016DecodeParam',
);
export interface ChipHX6016DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  BlankVoltageLevel?: number;
}
export interface ChipHX6016DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  BlankVoltageLevel?: number;
}
export interface ChipHX6016DecodeParam extends ChipHX6016DecodeParamBase {
  '@_xsi:type'?: 'ChipHX6016DecodeParam';
}
export interface ChipHX6016DecodeParamEncoded extends ChipHX6016DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipHX6016DecodeParam';
}
