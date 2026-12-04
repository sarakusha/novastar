import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip16159ExtendPropertyBase: t.Type<
  Chip16159ExtendPropertyBase,
  Chip16159ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      EliminateAfterLowGrade: common.UInt8_7, // #63646
      DimCompensation: common.UInt8_1, // #63672
      LowAshImprovement2: common.UInt8_3,
    }),
    t.partial({
      LowAshImprovement1: common.UInt8,
    }),
  ],
  'Chip16159ExtendPropertyBase',
);
/**
 * Codec for {@link Chip16159ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63636
 */
export const Chip16159ExtendProperty: t.Type<
  Chip16159ExtendProperty,
  Chip16159ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip16159ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip16159ExtendProperty') })],
  'Chip16159ExtendProperty',
);
export interface Chip16159ExtendPropertyBase extends ChipBaseExtendPropey {
  EliminateAfterLowGrade: number;
  DimCompensation: number;
  LowAshImprovement1?: number;
  LowAshImprovement2: number;
}
export type Chip16159ExtendPropertyBaseEncoded = Chip16159ExtendPropertyBase;
export interface Chip16159ExtendProperty extends Chip16159ExtendPropertyBase {
  '@_xsi:type'?: 'Chip16159ExtendProperty';
}
export type Chip16159ExtendPropertyEncoded = Chip16159ExtendProperty;
