import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16158ExtendPropertyBase: t.Type<
  ChipSM16158ExtendPropertyBase,
  ChipSM16158ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #59845
      RLowAshImprovement: common.UInt8, // #59858
      GLowAshImprovement: common.UInt8, // #59871
      BLowAshImprovement: common.UInt8, // #59884
      OpenDetection: common.Bool, // #59897
      REnableOpenInspection: common.Bool, // #59910
      GEnableOpenInspection: common.Bool, // #59923
      BEnableOpenInspection: common.Bool, // #59936
      RLowAshPitsImprove: common.UInt8, // #59949
      GLowAshPitsImprove: common.UInt8, // #59962
      BLowAshPitsImprove: common.UInt8, // #59975
      RDimInterval: common.UInt8, // #59988
      GDimInterval: common.UInt8, // #60001
      BDimInterval: common.UInt8, // #60014
      RDimCompensation: common.UInt8, // #60027
      GDimCompensation: common.UInt8, // #60040
      BDimCompensation: common.UInt8, // #60053
      RedRegValueConfigFirst: common.UInt16, // #60066
      GreenRegValueConfigFirst: common.UInt16, // #60079
      BlueRegValueConfigFirst: common.UInt16, // #60092
      VRedRegValueConfigFirst: common.UInt16, // #60105
      RedRegValueConfigSecond: common.UInt16, // #60118
      GreenRegValueConfigSecond: common.UInt16, // #60131
      BlueRegValueConfigSecond: common.UInt16, // #60144
      VRedRegValueConfigSecond: common.UInt16, // #60157
    }),
  ],
  'ChipSM16158ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16158ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59794
 */
export const ChipSM16158ExtendProperty: t.Type<
  ChipSM16158ExtendProperty,
  ChipSM16158ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16158ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16158ExtendProperty') }),
  ],
  'ChipSM16158ExtendProperty',
);
export interface ChipSM16158ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RLowAshImprovement?: number;
  GLowAshImprovement?: number;
  BLowAshImprovement?: number;
  OpenDetection?: boolean;
  REnableOpenInspection?: boolean;
  GEnableOpenInspection?: boolean;
  BEnableOpenInspection?: boolean;
  RLowAshPitsImprove?: number;
  GLowAshPitsImprove?: number;
  BLowAshPitsImprove?: number;
  RDimInterval?: number;
  GDimInterval?: number;
  BDimInterval?: number;
  RDimCompensation?: number;
  GDimCompensation?: number;
  BDimCompensation?: number;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
}
export type ChipSM16158ExtendPropertyBaseEncoded = ChipSM16158ExtendPropertyBase;
export interface ChipSM16158ExtendProperty extends ChipSM16158ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16158ExtendProperty';
}
export type ChipSM16158ExtendPropertyEncoded = ChipSM16158ExtendProperty;
