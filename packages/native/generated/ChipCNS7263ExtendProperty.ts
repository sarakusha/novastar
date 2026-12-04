import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCNS7263ExtendPropertyBase: t.Type<
  ChipCNS7263ExtendPropertyBase,
  ChipCNS7263ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_4, // #2124
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      OPEN_DET: common.Bool, // #2128
      SCAN_LINE: common.UInt8, // #2141
      PWM_OPT: common.UInt8, // #2150
      PWM_REV: common.Bool, // #2164
      ADJ: common.UInt8, // #2177
      IGAIN: common.UInt16, // #2191
      ADJ_Enable: common.Bool, // #2225
      KeenPointVoltage: common.UInt8, // #2238
      FirstLineOffsetCompensation: common.UInt8, // #2252
      PWM_ALL: common.UInt8, // #2266
      PWM_ALL_Enable: common.Bool, // #2280
      FirstLineOffsetCompensation_Enable: common.Bool, // #2293
      OPEN_RST: common.Bool,
    }),
  ],
  'ChipCNS7263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7263.decompiled.cs:2123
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
export type ChipCNS7263ExtendPropertyBaseEncoded = ChipCNS7263ExtendPropertyBase;
export interface ChipCNS7263ExtendProperty extends ChipCNS7263ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7263ExtendProperty';
}
export type ChipCNS7263ExtendPropertyEncoded = ChipCNS7263ExtendProperty;
