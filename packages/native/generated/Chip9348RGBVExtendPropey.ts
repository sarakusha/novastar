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
      GrayscaleSelect: common.UInt8_2, // #57118
      LastGhostAbatement2: common.UInt8_2,
    }),
    t.partial({
      RedProperty: Chip9348ExtendProperty, // #57058
      GreenProperty: Chip9348ExtendProperty, // #57060
      BlueProperty: Chip9348ExtendProperty, // #57062
      VRedProperty: Chip9348ExtendProperty, // #57092
      DummyGclkEn: common.Bool, // #57105
      LastGhostAbatement1: common.UInt8, // #57131
      FailureLEDElimination: common.Bool, // #57144
      RedGain: common.Int32, // #57157
      BlueGain: common.Int32, // #57169
      GreenGain: common.Int32, // #57181
      RedRegValueConfigThird: common.UInt16, // #57193
      GreenRegValueConfigThird: common.UInt16, // #57206
      BlueRegValueConfigThird: common.UInt16, // #57219
      VRedRegValueConfigThird: common.UInt16, // #57232
      RedRegValueConfigSpecial: common.UInt16, // #57245
      GreenRegValueConfigSpecial: common.UInt16, // #57258
      BlueRegValueConfigSpecial: common.UInt16, // #57271
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip9348RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip9348RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57057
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
