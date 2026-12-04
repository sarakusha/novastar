import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5359ExtendPropertyBase: t.Type<
  Chip5359ExtendPropertyBase,
  Chip5359ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      OpenDetectionVoltage: common.UInt8, // #50621
      CloseDetectionVoltage: common.UInt8, // #50634
      CoarseGrade: common.UInt16, // #50647
      AdvancedLowGayCompensation: common.UInt16, // #50660
      LowGayCompensation: common.UInt16, // #50673
    }),
  ],
  'Chip5359ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5359ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:50610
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
export interface Chip5359ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  OpenDetectionVoltage?: number;
  CloseDetectionVoltage?: number;
  CoarseGrade?: number;
  AdvancedLowGayCompensation?: number;
  LowGayCompensation?: number;
}
export interface Chip5359ExtendProperty extends Chip5359ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5359ExtendProperty';
}
export interface Chip5359ExtendPropertyEncoded extends Chip5359ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5359ExtendProperty';
}
