import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSUM2030ExtendPropertyBase,
} from './ChipSUM2030ExtendProperty';
export const ChipSUM2032ExtendPropertyBase: t.Type<
  ChipSUM2032ExtendPropertyBase,
  ChipSUM2032ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2030ExtendPropertyBase,
    t.type({
      RColumnGhostCancelingMode: common.UInt8_56, // #63237
      GColumnGhostCancelingMode: common.UInt8_56, // #63250
      BColumnGhostCancelingMode: common.UInt8_56, // #63263
      VRColumnGhostCancelingMode: common.UInt8_56, // #63276
      RColumnGhostCanceling: common.UInt8_7, // #63289
      GColumnGhostCanceling: common.UInt8_5, // #63302
      BColumnGhostCanceling: common.UInt8_3, // #63315
      VRColumnGhostCanceling: common.UInt8_7, // #63328
      RLowGrayMode: common.UInt8_7, // #63341
      GLowGrayMode: common.UInt8_1, // #63354
      BLowGrayMode: common.UInt8_1, // #63367
      VRLowGrayMode: common.UInt8_7, // #63380
      RLowGrayCompensation: common.UInt8_1, // #63393
      GLowGrayCompensation: common.UInt8_4, // #63406
      BLowGrayCompensation: common.UInt8_4, // #63419
      VRLowGrayCompensation: common.UInt8_1,
    }),
    t.partial({}),
  ],
  'ChipSUM2032ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2032ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63204
 */
export const ChipSUM2032ExtendProperty: t.Type<
  ChipSUM2032ExtendProperty,
  ChipSUM2032ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2032ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSUM2032ExtendProperty') }),
  ],
  'ChipSUM2032ExtendProperty',
);
export interface ChipSUM2032ExtendPropertyBase extends ChipSUM2030ExtendPropertyBase {
  RColumnGhostCancelingMode: number;
  GColumnGhostCancelingMode: number;
  BColumnGhostCancelingMode: number;
  VRColumnGhostCancelingMode: number;
  RColumnGhostCanceling: number;
  GColumnGhostCanceling: number;
  BColumnGhostCanceling: number;
  VRColumnGhostCanceling: number;
  RLowGrayMode: number;
  GLowGrayMode: number;
  BLowGrayMode: number;
  VRLowGrayMode: number;
  RLowGrayCompensation: number;
  GLowGrayCompensation: number;
  BLowGrayCompensation: number;
  VRLowGrayCompensation: number;
}
export type ChipSUM2032ExtendPropertyBaseEncoded = ChipSUM2032ExtendPropertyBase;
export interface ChipSUM2032ExtendProperty extends ChipSUM2032ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2032ExtendProperty';
}
export type ChipSUM2032ExtendPropertyEncoded = ChipSUM2032ExtendProperty;
