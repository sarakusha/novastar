import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip9348ExtendProperty } from './Chip9348ExtendProperty'; // import
/**
 * Codec for interface {@link Chip9348RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:54665
 */
export const Chip9348RGBVExtendPropey = t.intersection(
  [
    t.type({
      GrayscaleSelect: common.UInt8_2, // #54727
      LastGhostAbatement2: common.UInt8_2,
    }),
    t.partial({
      RedProperty: Chip9348ExtendProperty, // #54667
      GreenProperty: Chip9348ExtendProperty, // #54669
      BlueProperty: Chip9348ExtendProperty, // #54671
      VRedProperty: Chip9348ExtendProperty, // #54701
      DummyGclkEn: common.Bool, // #54714
      LastGhostAbatement1: common.UInt8, // #54740
      FailureLEDElimination: common.Bool, // #54753
      RedGain: common.Int32, // #54766
      BlueGain: common.Int32, // #54778
      GreenGain: common.Int32, // #54790
      RedRegValueConfigThird: common.UInt16, // #54802
      GreenRegValueConfigThird: common.UInt16, // #54815
      BlueRegValueConfigThird: common.UInt16, // #54828
      VRedRegValueConfigThird: common.UInt16, // #54841
      RedRegValueConfigSpecial: common.UInt16, // #54854
      GreenRegValueConfigSpecial: common.UInt16, // #54867
      BlueRegValueConfigSpecial: common.UInt16, // #54880
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip9348RGBVExtendPropey',
);
export interface Chip9348RGBVExtendPropey extends t.TypeOf<typeof Chip9348RGBVExtendPropey> {
  RedProperty?: Chip9348ExtendProperty;
  GreenProperty?: Chip9348ExtendProperty;
  BlueProperty?: Chip9348ExtendProperty;
  VRedProperty?: Chip9348ExtendProperty;
}
