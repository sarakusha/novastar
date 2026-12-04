import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMY9862ExtendPropertyBase: t.Type<
  ChipMY9862ExtendPropertyBase,
  ChipMY9862ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      CompensationMode: common.Bool, // #58313
      LowAshImprovement: common.UInt8, // #58326
      FirstSweepCompensation: common.UInt8, // #58339
      EliminateGhostingSet: common.UInt8, // #58352
    }),
  ],
  'ChipMY9862ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9862ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58303
 */
export const ChipMY9862ExtendProperty: t.Type<
  ChipMY9862ExtendProperty,
  ChipMY9862ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9862ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9862ExtendProperty') }),
  ],
  'ChipMY9862ExtendProperty',
);
export interface ChipMY9862ExtendPropertyBase extends ChipBaseExtendPropey {
  CompensationMode?: boolean;
  LowAshImprovement?: number;
  FirstSweepCompensation?: number;
  EliminateGhostingSet?: number;
}
export type ChipMY9862ExtendPropertyBaseEncoded = ChipMY9862ExtendPropertyBase;
export interface ChipMY9862ExtendProperty extends ChipMY9862ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9862ExtendProperty';
}
export type ChipMY9862ExtendPropertyEncoded = ChipMY9862ExtendProperty;
