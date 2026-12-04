import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipTLC5948AExtendPropertyBase: t.Type<
  ChipTLC5948AExtendPropertyBase,
  ChipTLC5948AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RepeatDisplayMode: common.Bool_true, // #58452
      PWMDisplayMode: common.Int32_1,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #58465
      OpenCheckVoltageRed: common.Int32, // #58478
      OpenCheckVoltageGreen: common.Int32, // #58491
      OpenCheckVoltageBlue: common.Int32, // #58504
      ShortCheckVoltageRed: common.Int32, // #58517
      ShortCheckVoltageGreen: common.Int32, // #58530
      ShortCheckVoltageBlue: common.Int32, // #58543
      HiddenCheck: common.Int32, // #58556
      CheckLostGain: common.Int32, // #58569
      GlobalBrightRed: common.Int32, // #58582
      GlobalBrightGreen: common.Int32, // #58595
      GlobalBrightBlue: common.Int32, // #58608
      RedRegValueConfigFirst: common.UInt16, // #58621
      GreenRegValueConfigFirst: common.UInt16, // #58634
      BlueRegValueConfigFirst: common.UInt16, // #58647
      VRedRegValueConfigFirst: common.UInt16, // #58660
      RedRegValueConfigSecond: common.UInt16, // #58673
      GreenRegValueConfigSecond: common.UInt16, // #58686
      BlueRegValueConfigSecond: common.UInt16, // #58699
      VRedRegValueConfigSecond: common.UInt16,
    }),
  ],
  'ChipTLC5948AExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC5948AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58394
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
export type ChipTLC5948AExtendPropertyBaseEncoded = ChipTLC5948AExtendPropertyBase;
export interface ChipTLC5948AExtendProperty extends ChipTLC5948AExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC5948AExtendProperty';
}
export type ChipTLC5948AExtendPropertyEncoded = ChipTLC5948AExtendProperty;
