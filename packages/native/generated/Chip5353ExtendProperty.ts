import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5353ExtendPropertyBase: t.Type<
  Chip5353ExtendPropertyBase,
  Chip5353ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      DeGhostLevel: common.UInt8, // #57905
      FirstSweepEliminateFirst: common.UInt8, // #57918
      FirstSweepEliminateTwo: common.UInt8, // #57931
      LowAshImprovementFirst: common.UInt8, // #57944
      LowAshImprovementTwo: common.UInt8, // #57957
      LowAshImprovementThrid: common.Bool, // #57970
      EnhancedMode: common.Bool, // #57983
      LowAshdimLineConpensentionY: common.Bool, // #57996
      OpenDetectPower: common.UInt8, // #58009
    }),
  ],
  'Chip5353ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5353ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57886
 */
export const Chip5353ExtendProperty: t.Type<
  Chip5353ExtendProperty,
  Chip5353ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5353ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5353ExtendProperty') })],
  'Chip5353ExtendProperty',
);
export interface Chip5353ExtendPropertyBase extends ChipBaseExtendPropey {
  DeGhostLevel?: number;
  FirstSweepEliminateFirst?: number;
  FirstSweepEliminateTwo?: number;
  LowAshImprovementFirst?: number;
  LowAshImprovementTwo?: number;
  LowAshImprovementThrid?: boolean;
  EnhancedMode?: boolean;
  LowAshdimLineConpensentionY?: boolean;
  OpenDetectPower?: number;
}
export interface Chip5353ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  DeGhostLevel?: number;
  FirstSweepEliminateFirst?: number;
  FirstSweepEliminateTwo?: number;
  LowAshImprovementFirst?: number;
  LowAshImprovementTwo?: number;
  LowAshImprovementThrid?: boolean;
  EnhancedMode?: boolean;
  LowAshdimLineConpensentionY?: boolean;
  OpenDetectPower?: number;
}
export interface Chip5353ExtendProperty extends Chip5353ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5353ExtendProperty';
}
export interface Chip5353ExtendPropertyEncoded extends Chip5353ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5353ExtendProperty';
}
