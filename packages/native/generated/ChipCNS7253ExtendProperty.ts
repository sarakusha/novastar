import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCNS7253ExtendPropertyBase: t.Type<
  ChipCNS7253ExtendPropertyBase,
  ChipCNS7253ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegFirst: common.UInt16, // #49
      RegSecond: common.UInt16, // #51
      RegThird: common.UInt16, // #53
      RegFourth: common.UInt16, // #55
      OPEN_DET: common.Bool, // #57
      SCAN_LINE: common.UInt8, // #70
      PWM_OPT: common.UInt8, // #79
      GCLK_DOUBLE: common.Bool, // #93
      PWM_GROUP: common.UInt16, // #106
      PWM_REV: common.Bool, // #119
      PartNumPerRefValue: common.UInt8, // #132
      ADJ: common.UInt8, // #145
      IGAIN: common.UInt16, // #159
      ADJ_Enable: common.Bool, // #193
      KeenPointVoltage: common.UInt8, // #206
      FirstLineOffsetCompensation: common.UInt8, // #220
      PWM_ALL: common.UInt8, // #234
      PWM_ALL_Enable: common.Bool, // #248
      FirstLineOffsetCompensation_Enable: common.Bool, // #261
      OPEN_RST: common.Bool, // #274
    }),
  ],
  'ChipCNS7253ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7253ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7253.decompiled.cs:48
 */
export const ChipCNS7253ExtendProperty: t.Type<
  ChipCNS7253ExtendProperty,
  ChipCNS7253ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCNS7253ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCNS7253ExtendProperty') }),
  ],
  'ChipCNS7253ExtendProperty',
);
export interface ChipCNS7253ExtendPropertyBase extends ChipBaseExtendPropey {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  OPEN_DET?: boolean;
  SCAN_LINE?: number;
  PWM_OPT?: number;
  GCLK_DOUBLE?: boolean;
  PWM_GROUP?: number;
  PWM_REV?: boolean;
  PartNumPerRefValue?: number;
  ADJ?: number;
  IGAIN?: number;
  ADJ_Enable?: boolean;
  KeenPointVoltage?: number;
  FirstLineOffsetCompensation?: number;
  PWM_ALL?: number;
  PWM_ALL_Enable?: boolean;
  FirstLineOffsetCompensation_Enable?: boolean;
  OPEN_RST?: boolean;
}
export interface ChipCNS7253ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegFirst?: number;
  RegSecond?: number;
  RegThird?: number;
  RegFourth?: number;
  OPEN_DET?: boolean;
  SCAN_LINE?: number;
  PWM_OPT?: number;
  GCLK_DOUBLE?: boolean;
  PWM_GROUP?: number;
  PWM_REV?: boolean;
  PartNumPerRefValue?: number;
  ADJ?: number;
  IGAIN?: number;
  ADJ_Enable?: boolean;
  KeenPointVoltage?: number;
  FirstLineOffsetCompensation?: number;
  PWM_ALL?: number;
  PWM_ALL_Enable?: boolean;
  FirstLineOffsetCompensation_Enable?: boolean;
  OPEN_RST?: boolean;
}
export interface ChipCNS7253ExtendProperty extends ChipCNS7253ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7253ExtendProperty';
}
export interface ChipCNS7253ExtendPropertyEncoded extends ChipCNS7253ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCNS7253ExtendProperty';
}
