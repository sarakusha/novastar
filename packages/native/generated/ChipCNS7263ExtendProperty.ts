import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCNS7263ExtendPropertyBase: t.Type<
  ChipCNS7263ExtendPropertyBase,
  ChipCNS7263ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_4, // #2128
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      OPEN_DET: common.Bool, // #2132
      SCAN_LINE: common.UInt8, // #2145
      PWM_OPT: common.UInt8, // #2154
      PWM_REV: common.Bool, // #2168
      ADJ: common.UInt8, // #2181
      IGAIN: common.UInt16, // #2195
      ADJ_Enable: common.Bool, // #2229
      KeenPointVoltage: common.UInt8, // #2242
      FirstLineOffsetCompensation: common.UInt8, // #2256
      PWM_ALL: common.UInt8, // #2270
      PWM_ALL_Enable: common.Bool, // #2284
      FirstLineOffsetCompensation_Enable: common.Bool, // #2297
      OPEN_RST: common.Bool,
    }),
  ],
  'ChipCNS7263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7263.decompiled.cs:2127
 */
export const ChipCNS7263ExtendProperty: t.Type<
  ChipCNS7263ExtendProperty,
  ChipCNS7263ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCNS7263ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCNS7263ExtendProperty') }),
  ],
  'ChipCNS7263ExtendProperty',
);
export interface ChipCNS7263ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  OPEN_DET?: boolean;
  SCAN_LINE?: number;
  PWM_OPT?: number;
  PWM_REV?: boolean;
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
export interface ChipCNS7263ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RegisterArray: number[];
  OPEN_DET?: boolean;
  SCAN_LINE?: number;
  PWM_OPT?: number;
  PWM_REV?: boolean;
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
export interface ChipCNS7263ExtendProperty extends ChipCNS7263ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7263ExtendProperty';
}
export interface ChipCNS7263ExtendPropertyEncoded extends ChipCNS7263ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCNS7263ExtendProperty';
}
