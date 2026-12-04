import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSUM2030ExtendPropertyBase,
  ChipSUM2030ExtendPropertyBaseEncoded,
} from './ChipSUM2030ExtendProperty';
export const ChipSUM2032ExtendPropertyBase: t.Type<
  ChipSUM2032ExtendPropertyBase,
  ChipSUM2032ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipSUM2030ExtendPropertyBase,
    t.type({
      RColumnGhostCancelingMode: common.UInt8_56, // #65628
      GColumnGhostCancelingMode: common.UInt8_56, // #65641
      BColumnGhostCancelingMode: common.UInt8_56, // #65654
      VRColumnGhostCancelingMode: common.UInt8_56, // #65667
      RColumnGhostCanceling: common.UInt8_7, // #65680
      GColumnGhostCanceling: common.UInt8_5, // #65693
      BColumnGhostCanceling: common.UInt8_3, // #65706
      VRColumnGhostCanceling: common.UInt8_7, // #65719
      RLowGrayMode: common.UInt8_7, // #65732
      GLowGrayMode: common.UInt8_1, // #65745
      BLowGrayMode: common.UInt8_1, // #65758
      VRLowGrayMode: common.UInt8_7, // #65771
      RLowGrayCompensation: common.UInt8_1, // #65784
      GLowGrayCompensation: common.UInt8_4, // #65797
      BLowGrayCompensation: common.UInt8_4, // #65810
      VRLowGrayCompensation: common.UInt8_1,
    }),
    t.partial({}),
  ],
  'ChipSUM2032ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSUM2032ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:65595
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
export interface ChipSUM2032ExtendPropertyBaseEncoded extends ChipSUM2030ExtendPropertyBaseEncoded {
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
export interface ChipSUM2032ExtendProperty extends ChipSUM2032ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSUM2032ExtendProperty';
}
export interface ChipSUM2032ExtendPropertyEncoded extends ChipSUM2032ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSUM2032ExtendProperty';
}
