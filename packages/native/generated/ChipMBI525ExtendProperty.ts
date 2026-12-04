import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI525ExtendPropertyBase: t.Type<
  ChipMBI525ExtendPropertyBase,
  ChipMBI525ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValueConfigFirst: common.withDefault(common.UInt16, 60735), // #59740
      LowCompsention: common.Bool_true, // #59753
      RefreshUp: common.Bool_true, // #59766
      GhostStall: common.Int32_11, // #59779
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59727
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
export interface ChipMBI525ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValueConfigFirst: number;
  LowCompsention: boolean;
  RefreshUp: boolean;
  GhostStall: number;
  GhostModle: number;
  SettingNoise?: number;
}
export interface ChipMBI525ExtendProperty extends ChipMBI525ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI525ExtendProperty';
}
export interface ChipMBI525ExtendPropertyEncoded extends ChipMBI525ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI525ExtendProperty';
}
