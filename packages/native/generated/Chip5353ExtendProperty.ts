import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip5353ExtendPropertyBase: t.Type<
  Chip5353ExtendPropertyBase,
  Chip5353ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      DeGhostLevel: common.UInt8, // #55514
      FirstSweepEliminateFirst: common.UInt8, // #55527
      FirstSweepEliminateTwo: common.UInt8, // #55540
      LowAshImprovementFirst: common.UInt8, // #55553
      LowAshImprovementTwo: common.UInt8, // #55566
      LowAshImprovementThrid: common.Bool, // #55579
      EnhancedMode: common.Bool, // #55592
      LowAshdimLineConpensentionY: common.Bool, // #55605
      OpenDetectPower: common.UInt8, // #55618
    }),
  ],
  'Chip5353ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5353ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:55494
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
export type Chip5353ExtendPropertyBaseEncoded = Chip5353ExtendPropertyBase;
export interface Chip5353ExtendProperty extends Chip5353ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5353ExtendProperty';
}
export type Chip5353ExtendPropertyEncoded = Chip5353ExtendProperty;
