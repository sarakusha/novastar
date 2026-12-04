import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5353ExtendProperty } from './Chip5353ExtendProperty'; // import
/**
 * Codec for interface {@link Chip5353RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:55771
 */
export const Chip5353RGBVExtendPropey = t.intersection(
  [
    t.type({
      GlobalCurrentGainAdjust: common.UInt8_5,
    }),
    t.partial({
      RedProperty: Chip5353ExtendProperty, // #55773
      GreenProperty: Chip5353ExtendProperty, // #55775
      BlueProperty: Chip5353ExtendProperty, // #55777
      VRedProperty: Chip5353ExtendProperty, // #55779
      GlobalCurrentGainConst: common.UInt8, // #55828
      FailureLEDElimination: common.Bool, // #55841
      EnableLowImprovement: common.Bool, // #55854
      LowImprovementFirst: common.UInt8, // #55867
      LowImprovementTwo: common.UInt8, // #55880
      EnableLowAshUniformity: common.Bool, // #55893
      EnableEnergyConserve: common.Bool, // #55906
      EnableGCLKMutiplier: common.Bool, // #55919
      RedRegValueConfigThird: common.UInt16, // #55932
      GreenRegValueConfigThird: common.UInt16, // #55945
      BlueRegValueConfigThird: common.UInt16, // #55958
      VRedRegValueConfigThird: common.UInt16, // #55971
      RedRegValueConfigSpecial: common.UInt16, // #55984
      GreenRegValueConfigSpecial: common.UInt16, // #55997
      BlueRegValueConfigSpecial: common.UInt16, // #56010
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip5353RGBVExtendPropey',
);
export interface Chip5353RGBVExtendPropey extends t.TypeOf<typeof Chip5353RGBVExtendPropey> {
  RedProperty?: Chip5353ExtendProperty;
  GreenProperty?: Chip5353ExtendProperty;
  BlueProperty?: Chip5353ExtendProperty;
  VRedProperty?: Chip5353ExtendProperty;
}
