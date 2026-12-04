import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip5359ExtendPropertyBase: t.Type<
  Chip5359ExtendPropertyBase,
  Chip5359ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      OpenDetectionVoltage: common.UInt8, // #48230
      CloseDetectionVoltage: common.UInt8, // #48243
      CoarseGrade: common.UInt16, // #48256
      AdvancedLowGayCompensation: common.UInt16, // #48269
      LowGayCompensation: common.UInt16, // #48282
    }),
  ],
  'Chip5359ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5359ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:48219
 */
export const Chip5359ExtendProperty: t.Type<
  Chip5359ExtendProperty,
  Chip5359ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5359ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5359ExtendProperty') })],
  'Chip5359ExtendProperty',
);
export interface Chip5359ExtendPropertyBase extends ChipBaseExtendPropey {
  OpenDetectionVoltage?: number;
  CloseDetectionVoltage?: number;
  CoarseGrade?: number;
  AdvancedLowGayCompensation?: number;
  LowGayCompensation?: number;
}
export type Chip5359ExtendPropertyBaseEncoded = Chip5359ExtendPropertyBase;
export interface Chip5359ExtendProperty extends Chip5359ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5359ExtendProperty';
}
export type Chip5359ExtendPropertyEncoded = Chip5359ExtendProperty;
