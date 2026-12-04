import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipFM6182ExtendPropertyBase: t.Type<
  ChipFM6182ExtendPropertyBase,
  ChipFM6182ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValueConfigFirst: common.UInt16_63, // #57485
      RegValueConfigSecond: common.UInt16_63,
    }),
    t.partial({
      CurrentLowCompsention: common.Int32, // #57511
      LowCompsention: common.Int32, // #57524
      FirstCompsentionOne: common.Int32, // #57537
      ErrorDetection: common.Int32, // #57550
      GhostElimination: common.Int32, // #57563
      DetectionEable: common.Int32, // #57576
      FirstCompsentionTwo: common.Int32, // #57589
      CurrentPoint: common.Int32, // #57602
      OpenUpTime: common.Int32, // #57615
      PDMOpenTime: common.Int32, // #57628
      ParityTimeSet: common.Int32,
    }),
  ],
  'ChipFM6182ExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6182ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57458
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
export type ChipFM6182ExtendPropertyBaseEncoded = ChipFM6182ExtendPropertyBase;
export interface ChipFM6182ExtendProperty extends ChipFM6182ExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6182ExtendProperty';
}
export type ChipFM6182ExtendPropertyEncoded = ChipFM6182ExtendProperty;
