import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipCFD2138SPCDecodeParamBase: t.Type<
  ChipCFD2138SPCDecodeParamBase,
  ChipCFD2138SPCDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #41
      IsNewDecodeType: common.Bool, // #51
      RegByteOne: common.UInt8, // #53
      RegByteTwo: common.UInt8, // #55
      RegByteThree: common.UInt8, // #57
      BlankVoltage: common.UInt8, // #59
      BlankMoudle: common.UInt8, // #72
      RepeatDecodingEnable: common.Bool, // #85
      DiscountOfLightBoard: common.UInt8, // #97
      NumOfICsInSeries: common.UInt8, // #109
    }),
  ],
  'ChipCFD2138SPCDecodeParamBase',
);
/**
 * Codec for {@link ChipCFD2138SPCDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_CFD2138SPC.decompiled.cs:38
 */
export const ChipCFD2138SPCDecodeParam: t.Type<
  ChipCFD2138SPCDecodeParam,
  ChipCFD2138SPCDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD2138SPCDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD2138SPCDecodeParam') }),
  ],
  'ChipCFD2138SPCDecodeParam',
);
export interface ChipCFD2138SPCDecodeParamBase extends DecodeChipParamBase {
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
export interface ChipCFD2138SPCDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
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
export interface ChipCFD2138SPCDecodeParam extends ChipCFD2138SPCDecodeParamBase {
  '@_xsi:type'?: 'ChipCFD2138SPCDecodeParam';
}
export interface ChipCFD2138SPCDecodeParamEncoded extends ChipCFD2138SPCDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipCFD2138SPCDecodeParam';
}
