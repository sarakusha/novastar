import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTLC5948AExtendPropertyBase: t.Type<
  ChipTLC5948AExtendPropertyBase,
  ChipTLC5948AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RepeatDisplayMode: common.Bool_true, // #60843
      PWMDisplayMode: common.Int32_1,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #60856
      OpenCheckVoltageRed: common.Int32, // #60869
      OpenCheckVoltageGreen: common.Int32, // #60882
      OpenCheckVoltageBlue: common.Int32, // #60895
      ShortCheckVoltageRed: common.Int32, // #60908
      ShortCheckVoltageGreen: common.Int32, // #60921
      ShortCheckVoltageBlue: common.Int32, // #60934
      HiddenCheck: common.Int32, // #60947
      CheckLostGain: common.Int32, // #60960
      GlobalBrightRed: common.Int32, // #60973
      GlobalBrightGreen: common.Int32, // #60986
      GlobalBrightBlue: common.Int32, // #60999
      RedRegValueConfigFirst: common.UInt16, // #61012
      GreenRegValueConfigFirst: common.UInt16, // #61025
      BlueRegValueConfigFirst: common.UInt16, // #61038
      VRedRegValueConfigFirst: common.UInt16, // #61051
      RedRegValueConfigSecond: common.UInt16, // #61064
      GreenRegValueConfigSecond: common.UInt16, // #61077
      BlueRegValueConfigSecond: common.UInt16, // #61090
      VRedRegValueConfigSecond: common.UInt16,
    }),
  ],
  'ChipTLC5948AExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC5948AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60785
 */
export const ChipTLC5948AExtendProperty: t.Type<
  ChipTLC5948AExtendProperty,
  ChipTLC5948AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC5948AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC5948AExtendProperty') }),
  ],
  'ChipTLC5948AExtendProperty',
);
export interface ChipTLC5948AExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RepeatDisplayMode: boolean;
  PWMDisplayMode: number;
  OpenCheckVoltageRed?: number;
  OpenCheckVoltageGreen?: number;
  OpenCheckVoltageBlue?: number;
  ShortCheckVoltageRed?: number;
  ShortCheckVoltageGreen?: number;
  ShortCheckVoltageBlue?: number;
  HiddenCheck?: number;
  CheckLostGain?: number;
  GlobalBrightRed?: number;
  GlobalBrightGreen?: number;
  GlobalBrightBlue?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
}
export interface ChipTLC5948AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RepeatDisplayMode: boolean;
  PWMDisplayMode: number;
  OpenCheckVoltageRed?: number;
  OpenCheckVoltageGreen?: number;
  OpenCheckVoltageBlue?: number;
  ShortCheckVoltageRed?: number;
  ShortCheckVoltageGreen?: number;
  ShortCheckVoltageBlue?: number;
  HiddenCheck?: number;
  CheckLostGain?: number;
  GlobalBrightRed?: number;
  GlobalBrightGreen?: number;
  GlobalBrightBlue?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
}
export interface ChipTLC5948AExtendProperty extends ChipTLC5948AExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5948AExtendProperty';
}
export interface ChipTLC5948AExtendPropertyEncoded extends ChipTLC5948AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTLC5948AExtendProperty';
}
