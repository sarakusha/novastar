import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16136ExtendPropertyBase: t.Type<
  ChipSM16136ExtendPropertyBase,
  ChipSM16136ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      BlankingEnable: common.Bool, // #62620
      BlankingVoltage: common.UInt8, // #62633
      LowImproveValue: common.UInt16, // #62646
      LowImproveEnable: common.Bool, // #62659
    }),
  ],
  'ChipSM16136ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16136ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62611
 */
export const ChipSM16136ExtendProperty: t.Type<
  ChipSM16136ExtendProperty,
  ChipSM16136ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16136ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16136ExtendProperty') }),
  ],
  'ChipSM16136ExtendProperty',
);
export interface ChipSM16136ExtendPropertyBase extends ChipBaseExtendPropey {
  BlankingEnable?: boolean;
  BlankingVoltage?: number;
  LowImproveValue?: number;
  LowImproveEnable?: boolean;
}
export interface ChipSM16136ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  BlankingEnable?: boolean;
  BlankingVoltage?: number;
  LowImproveValue?: number;
  LowImproveEnable?: boolean;
}
export interface ChipSM16136ExtendProperty extends ChipSM16136ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16136ExtendProperty';
}
export interface ChipSM16136ExtendPropertyEncoded extends ChipSM16136ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16136ExtendProperty';
}
