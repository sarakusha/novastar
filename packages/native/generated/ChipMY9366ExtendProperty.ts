import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9366ExtendPropertyBase: t.Type<
  ChipMY9366ExtendPropertyBase,
  ChipMY9366ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RIsClearGhost: common.Bool_true, // #65498
      GIsClearGhost: common.Bool_true, // #65511
      BIsClearGhost: common.Bool_true, // #65524
      VRIsClearGhost: common.Bool_true,
    }),
    t.partial({
      RFirstScancompensation: common.UInt8, // #65290
      GFirstScancompensation: common.UInt8, // #65303
      BFirstScancompensation: common.UInt8, // #65316
      VRFirstScancompensation: common.UInt8, // #65329
      RSmallAdjust: common.UInt8, // #65342
      GSmallAdjust: common.UInt8, // #65355
      BSmallAdjust: common.UInt8, // #65368
      VRSmallAdjust: common.UInt8, // #65381
      RCurrentCompensation: common.Bool, // #65394
      GCurrentCompensation: common.Bool, // #65407
      BCurrentCompensation: common.Bool, // #65420
      VRCurrentCompensation: common.Bool, // #65433
      RLowGrayValue: common.UInt8, // #65446
      GLowGrayValue: common.UInt8, // #65459
      BLowGrayValue: common.UInt8, // #65472
      VRLowGrayValue: common.UInt8,
    }),
  ],
  'ChipMY9366ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9366ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65249
 */
export const ChipMY9366ExtendProperty: t.Type<
  ChipMY9366ExtendProperty,
  ChipMY9366ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9366ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9366ExtendProperty') }),
  ],
  'ChipMY9366ExtendProperty',
);
export interface ChipMY9366ExtendPropertyBase extends ChipBaseExtendPropey {
  RFirstScancompensation?: number;
  GFirstScancompensation?: number;
  BFirstScancompensation?: number;
  VRFirstScancompensation?: number;
  RSmallAdjust?: number;
  GSmallAdjust?: number;
  BSmallAdjust?: number;
  VRSmallAdjust?: number;
  RCurrentCompensation?: boolean;
  GCurrentCompensation?: boolean;
  BCurrentCompensation?: boolean;
  VRCurrentCompensation?: boolean;
  RLowGrayValue?: number;
  GLowGrayValue?: number;
  BLowGrayValue?: number;
  VRLowGrayValue?: number;
  RIsClearGhost: boolean;
  GIsClearGhost: boolean;
  BIsClearGhost: boolean;
  VRIsClearGhost: boolean;
}
export interface ChipMY9366ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RFirstScancompensation?: number;
  GFirstScancompensation?: number;
  BFirstScancompensation?: number;
  VRFirstScancompensation?: number;
  RSmallAdjust?: number;
  GSmallAdjust?: number;
  BSmallAdjust?: number;
  VRSmallAdjust?: number;
  RCurrentCompensation?: boolean;
  GCurrentCompensation?: boolean;
  BCurrentCompensation?: boolean;
  VRCurrentCompensation?: boolean;
  RLowGrayValue?: number;
  GLowGrayValue?: number;
  BLowGrayValue?: number;
  VRLowGrayValue?: number;
  RIsClearGhost: boolean;
  GIsClearGhost: boolean;
  BIsClearGhost: boolean;
  VRIsClearGhost: boolean;
}
export interface ChipMY9366ExtendProperty extends ChipMY9366ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9366ExtendProperty';
}
export interface ChipMY9366ExtendPropertyEncoded extends ChipMY9366ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9366ExtendProperty';
}
