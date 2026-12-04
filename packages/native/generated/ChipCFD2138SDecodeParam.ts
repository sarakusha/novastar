import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipCFD2138SDecodeParamBase: t.Type<
  ChipCFD2138SDecodeParamBase,
  ChipCFD2138SDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #39
      IsNewDecodeType: common.Bool, // #49
      RegByteOne: common.UInt8, // #51
      RegByteTwo: common.UInt8, // #53
      RegByteThree: common.UInt8, // #55
      BlankVoltage: common.UInt8, // #57
      BlankMoudle: common.UInt8, // #69
      RepeatDecodingEnable: common.Bool, // #81
      DiscountOfLightBoard: common.UInt8, // #93
      NumOfICsInSeries: common.UInt8, // #105
    }),
  ],
  'ChipCFD2138SDecodeParamBase',
);
/**
 * Codec for {@link ChipCFD2138SDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_CFD2138S.decompiled.cs:35
 */
export const ChipCFD2138SDecodeParam: t.Type<
  ChipCFD2138SDecodeParam,
  ChipCFD2138SDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipCFD2138SDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipCFD2138SDecodeParam') })],
  'ChipCFD2138SDecodeParam',
);
export interface ChipCFD2138SDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  RegByteOne?: number;
  RegByteTwo?: number;
  RegByteThree?: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  RepeatDecodingEnable?: boolean;
  DiscountOfLightBoard?: number;
  NumOfICsInSeries?: number;
}
export interface ChipCFD2138SDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  RegByteOne?: number;
  RegByteTwo?: number;
  RegByteThree?: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  RepeatDecodingEnable?: boolean;
  DiscountOfLightBoard?: number;
  NumOfICsInSeries?: number;
}
export interface ChipCFD2138SDecodeParam extends ChipCFD2138SDecodeParamBase {
  '@_xsi:type'?: 'ChipCFD2138SDecodeParam';
}
export interface ChipCFD2138SDecodeParamEncoded extends ChipCFD2138SDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipCFD2138SDecodeParam';
}
