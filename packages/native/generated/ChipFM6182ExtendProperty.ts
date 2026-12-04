import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6182ExtendPropertyBase: t.Type<
  ChipFM6182ExtendPropertyBase,
  ChipFM6182ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValueConfigFirst: common.UInt16_63, // #59876
      RegValueConfigSecond: common.UInt16_63,
    }),
    t.partial({
      CurrentLowCompsention: common.Int32, // #59902
      LowCompsention: common.Int32, // #59915
      FirstCompsentionOne: common.Int32, // #59928
      ErrorDetection: common.Int32, // #59941
      GhostElimination: common.Int32, // #59954
      DetectionEable: common.Int32, // #59967
      FirstCompsentionTwo: common.Int32, // #59980
      CurrentPoint: common.Int32, // #59993
      OpenUpTime: common.Int32, // #60006
      PDMOpenTime: common.Int32, // #60019
      ParityTimeSet: common.Int32,
    }),
  ],
  'ChipFM6182ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6182ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59849
 */
export const ChipFM6182ExtendProperty: t.Type<
  ChipFM6182ExtendProperty,
  ChipFM6182ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6182ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6182ExtendProperty') }),
  ],
  'ChipFM6182ExtendProperty',
);
export interface ChipFM6182ExtendPropertyBase extends ChipBaseExtendPropey {
  RegValueConfigFirst: number;
  RegValueConfigSecond: number;
  CurrentLowCompsention?: number;
  LowCompsention?: number;
  FirstCompsentionOne?: number;
  ErrorDetection?: number;
  GhostElimination?: number;
  DetectionEable?: number;
  FirstCompsentionTwo?: number;
  CurrentPoint?: number;
  OpenUpTime?: number;
  PDMOpenTime?: number;
  ParityTimeSet?: number;
}
export interface ChipFM6182ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegValueConfigFirst: number;
  RegValueConfigSecond: number;
  CurrentLowCompsention?: number;
  LowCompsention?: number;
  FirstCompsentionOne?: number;
  ErrorDetection?: number;
  GhostElimination?: number;
  DetectionEable?: number;
  FirstCompsentionTwo?: number;
  CurrentPoint?: number;
  OpenUpTime?: number;
  PDMOpenTime?: number;
  ParityTimeSet?: number;
}
export interface ChipFM6182ExtendProperty extends ChipFM6182ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6182ExtendProperty';
}
export interface ChipFM6182ExtendPropertyEncoded extends ChipFM6182ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6182ExtendProperty';
}
