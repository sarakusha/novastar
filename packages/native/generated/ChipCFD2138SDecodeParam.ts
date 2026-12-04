import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeChipParamBase } from './DecodeChipParamBase'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
export const ChipCFD2138SDecodeParamBase = t.intersection(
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
export const ChipCFD2138SDecodeParam = t.intersection(
  [ChipCFD2138SDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipCFD2138SDecodeParam') })],
  'ChipCFD2138SDecodeParam',
);
export interface ChipCFD2138SDecodeParam extends t.TypeOf<typeof ChipCFD2138SDecodeParam> {
  DecodeChipType?: DecodeTypeEnum;
}
