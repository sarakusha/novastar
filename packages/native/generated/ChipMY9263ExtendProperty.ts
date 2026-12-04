import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMY9263ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      EnResetAPDMOrPWM: common.Bool_true, // #56922
      EnManualSyc: common.Bool_true,
    }),
    t.partial({
      ModeSelecte: common.Bool, // #56883
      PowerSavingMode: common.Bool, // #56896
      GclkMonitor: common.Bool, // #56935
      GclkPrivider: common.Bool, // #56948
      EnAutoCloseChannel: common.Bool, // #56961
      LedThreadType: common.UInt8,
    }),
  ],
  'ChipMY9263ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9263ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56865
 */
export const ChipMY9263ExtendProperty = t.intersection(
  [
    ChipMY9263ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9263ExtendProperty') }),
  ],
  'ChipMY9263ExtendProperty',
);
export interface ChipMY9263ExtendProperty extends t.TypeOf<typeof ChipMY9263ExtendProperty> {}
