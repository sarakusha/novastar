import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const Chip5353ExtendPropertyBase = t.intersection(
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
export const Chip5353ExtendProperty = t.intersection(
  [Chip5353ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5353ExtendProperty') })],
  'Chip5353ExtendProperty',
);
export interface Chip5353ExtendProperty extends t.TypeOf<typeof Chip5353ExtendProperty> {}
