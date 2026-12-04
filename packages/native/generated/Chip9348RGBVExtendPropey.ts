import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip9348ExtendProperty, Chip9348ExtendPropertyEncoded } from './Chip9348ExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip9348RGBVExtendPropeyBase: t.Type<
  Chip9348RGBVExtendPropeyBase,
  Chip9348RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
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
  'Chip9348RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip9348RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:54666
 */
export const Chip9348RGBVExtendPropey: t.Type<
  Chip9348RGBVExtendPropey,
  Chip9348RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip9348RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip9348RGBVExtendPropey') }),
  ],
  'Chip9348RGBVExtendPropey',
);
export interface Chip9348RGBVExtendPropeyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip9348ExtendProperty;
  GreenProperty?: Chip9348ExtendProperty;
  BlueProperty?: Chip9348ExtendProperty;
  VRedProperty?: Chip9348ExtendProperty;
  GrayscaleSelect: number;
  DummyGclkEn?: boolean;
  LastGhostAbatement1?: number;
  LastGhostAbatement2: number;
  FailureLEDElimination?: boolean;
  RedGain?: number;
  BlueGain?: number;
  GreenGain?: number;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip9348RGBVExtendPropeyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip9348ExtendPropertyEncoded;
  GreenProperty?: Chip9348ExtendPropertyEncoded;
  BlueProperty?: Chip9348ExtendPropertyEncoded;
  VRedProperty?: Chip9348ExtendPropertyEncoded;
  GrayscaleSelect: number;
  DummyGclkEn?: boolean;
  LastGhostAbatement1?: number;
  LastGhostAbatement2: number;
  FailureLEDElimination?: boolean;
  RedGain?: number;
  BlueGain?: number;
  GreenGain?: number;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip9348RGBVExtendPropey extends Chip9348RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip9348RGBVExtendPropey';
}
export interface Chip9348RGBVExtendPropeyEncoded extends Chip9348RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip9348RGBVExtendPropey';
}
