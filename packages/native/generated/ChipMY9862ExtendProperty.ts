import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9862ExtendPropertyBase: t.Type<
  ChipMY9862ExtendPropertyBase,
  ChipMY9862ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      CompensationMode: common.Bool, // #60704
      LowAshImprovement: common.UInt8, // #60717
      FirstSweepCompensation: common.UInt8, // #60730
      EliminateGhostingSet: common.UInt8, // #60743
    }),
  ],
  'ChipMY9862ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9862ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60695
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
export interface ChipMY9862ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  CompensationMode?: boolean;
  LowAshImprovement?: number;
  FirstSweepCompensation?: number;
  EliminateGhostingSet?: number;
}
export interface ChipMY9862ExtendProperty extends ChipMY9862ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9862ExtendProperty';
}
export interface ChipMY9862ExtendPropertyEncoded extends ChipMY9862ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9862ExtendProperty';
}
