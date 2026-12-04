import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9263ExtendPropertyBase: t.Type<
  ChipMY9263ExtendPropertyBase,
  ChipMY9263ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      EnResetAPDMOrPWM: common.Bool_true, // #59313
      EnManualSyc: common.Bool_true,
    }),
    t.partial({
      ModeSelecte: common.Bool, // #59274
      PowerSavingMode: common.Bool, // #59287
      GclkMonitor: common.Bool, // #59326
      GclkPrivider: common.Bool, // #59339
      EnAutoCloseChannel: common.Bool, // #59352
      LedThreadType: common.UInt8,
    }),
  ],
  'ChipMY9263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59257
 */
export const ChipMY9263ExtendProperty: t.Type<
  ChipMY9263ExtendProperty,
  ChipMY9263ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9263ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9263ExtendProperty') }),
  ],
  'ChipMY9263ExtendProperty',
);
export interface ChipMY9263ExtendPropertyBase extends ChipBaseExtendPropey {
  ModeSelecte?: boolean;
  PowerSavingMode?: boolean;
  GclkMonitor?: boolean;
  EnResetAPDMOrPWM: boolean;
  EnManualSyc: boolean;
  GclkPrivider?: boolean;
  EnAutoCloseChannel?: boolean;
  LedThreadType?: number;
}
export interface ChipMY9263ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ModeSelecte?: boolean;
  PowerSavingMode?: boolean;
  GclkMonitor?: boolean;
  EnResetAPDMOrPWM: boolean;
  EnManualSyc: boolean;
  GclkPrivider?: boolean;
  EnAutoCloseChannel?: boolean;
  LedThreadType?: number;
}
export interface ChipMY9263ExtendProperty extends ChipMY9263ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9263ExtendProperty';
}
export interface ChipMY9263ExtendPropertyEncoded extends ChipMY9263ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9263ExtendProperty';
}
