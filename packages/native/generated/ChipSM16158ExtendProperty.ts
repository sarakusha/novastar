import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16158ExtendPropertyBase: t.Type<
  ChipSM16158ExtendPropertyBase,
  ChipSM16158ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #62236
      RLowAshImprovement: common.UInt8, // #62249
      GLowAshImprovement: common.UInt8, // #62262
      BLowAshImprovement: common.UInt8, // #62275
      OpenDetection: common.Bool, // #62288
      REnableOpenInspection: common.Bool, // #62301
      GEnableOpenInspection: common.Bool, // #62314
      BEnableOpenInspection: common.Bool, // #62327
      RLowAshPitsImprove: common.UInt8, // #62340
      GLowAshPitsImprove: common.UInt8, // #62353
      BLowAshPitsImprove: common.UInt8, // #62366
      RDimInterval: common.UInt8, // #62379
      GDimInterval: common.UInt8, // #62392
      BDimInterval: common.UInt8, // #62405
      RDimCompensation: common.UInt8, // #62418
      GDimCompensation: common.UInt8, // #62431
      BDimCompensation: common.UInt8, // #62444
      RedRegValueConfigFirst: common.UInt16, // #62457
      GreenRegValueConfigFirst: common.UInt16, // #62470
      BlueRegValueConfigFirst: common.UInt16, // #62483
      VRedRegValueConfigFirst: common.UInt16, // #62496
      RedRegValueConfigSecond: common.UInt16, // #62509
      GreenRegValueConfigSecond: common.UInt16, // #62522
      BlueRegValueConfigSecond: common.UInt16, // #62535
      VRedRegValueConfigSecond: common.UInt16, // #62548
    }),
  ],
  'ChipSM16158ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16158ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62185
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
export interface ChipSM16158ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface ChipSM16158ExtendProperty extends ChipSM16158ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16158ExtendProperty';
}
export interface ChipSM16158ExtendPropertyEncoded extends ChipSM16158ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16158ExtendProperty';
}
