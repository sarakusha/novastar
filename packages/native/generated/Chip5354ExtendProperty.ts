import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5354ExtendPropertyBase: t.Type<
  Chip5354ExtendPropertyBase,
  Chip5354ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      DeGhostLevel: common.UInt8, // #58492
      FirstSweepEliminateFirst: common.UInt8, // #58505
      FirstSweepEliminateTwo: common.UInt8, // #58518
      LowAshImprovementFirst: common.UInt8, // #58531
      LowAshImprovementTwo: common.UInt8, // #58544
      LowAshImprovementThrid: common.Bool, // #58557
      EnhancedMode: common.Bool, // #58570
      LowAshdimLineConpensentionY: common.Bool, // #58583
      OpenDetectPower: common.UInt8, // #58596
    }),
  ],
  'Chip5354ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5354ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58473
 */
export const Chip5354ExtendProperty: t.Type<
  Chip5354ExtendProperty,
  Chip5354ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5354ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5354ExtendProperty') })],
  'Chip5354ExtendProperty',
);
export interface Chip5354ExtendPropertyBase extends ChipBaseExtendPropey {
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
export interface Chip5354ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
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
export interface Chip5354ExtendProperty extends Chip5354ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5354ExtendProperty';
}
export interface Chip5354ExtendPropertyEncoded extends Chip5354ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5354ExtendProperty';
}
