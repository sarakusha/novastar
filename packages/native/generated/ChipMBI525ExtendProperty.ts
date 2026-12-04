import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI525ExtendPropertyBase: t.Type<
  ChipMBI525ExtendPropertyBase,
  ChipMBI525ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValueConfigFirst: common.withDefault(common.UInt16, 60735), // #57349
      LowCompsention: common.Bool_true, // #57362
      RefreshUp: common.Bool_true, // #57375
      GhostStall: common.Int32_11, // #57388
      GhostModle: common.Int32_1,
    }),
    t.partial({
      SettingNoise: common.Int32,
    }),
  ],
  'ChipMBI525ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI525ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57336
 */
export const ChipMBI525ExtendProperty: t.Type<
  ChipMBI525ExtendProperty,
  ChipMBI525ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI525ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI525ExtendProperty') }),
  ],
  'ChipMBI525ExtendProperty',
);
export interface ChipMBI525ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValueConfigFirst: number;
  LowCompsention: boolean;
  RefreshUp: boolean;
  GhostStall: number;
  GhostModle: number;
  SettingNoise?: number;
}
export type ChipMBI525ExtendPropertyBaseEncoded = ChipMBI525ExtendPropertyBase;
export interface ChipMBI525ExtendProperty extends ChipMBI525ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI525ExtendProperty';
}
export type ChipMBI525ExtendPropertyEncoded = ChipMBI525ExtendProperty;
