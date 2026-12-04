import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5051BExtendPropey, Chip5051BExtendPropeyEncoded } from './Chip5051BExtendPropey'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip5051BRGBVExtendPropeyBase: t.Type<
  Chip5051BRGBVExtendPropeyBase,
  Chip5051BRGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.partial({
      RedProperty: Chip5051BExtendPropey, // #45491
      GreenProperty: Chip5051BExtendPropey, // #45493
      BlueProperty: Chip5051BExtendPropey, // #45495
      VRedProperty: Chip5051BExtendPropey, // #45497
      RedRegValueConfigThird: common.UInt16, // #45509
      GreenRegValueConfigThird: common.UInt16, // #45522
      BlueRegValueConfigThird: common.UInt16, // #45535
      VRedRegValueConfigThird: common.UInt16, // #45548
      FailureLEDElimination: common.Bool, // #45561
    }),
  ],
  'Chip5051BRGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5051BRGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45490
 */
export const Chip5051BRGBVExtendPropey: t.Type<
  Chip5051BRGBVExtendPropey,
  Chip5051BRGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5051BRGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5051BRGBVExtendPropey') }),
  ],
  'Chip5051BRGBVExtendPropey',
);
export interface Chip5051BRGBVExtendPropeyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip5051BExtendPropey;
  GreenProperty?: Chip5051BExtendPropey;
  BlueProperty?: Chip5051BExtendPropey;
  VRedProperty?: Chip5051BExtendPropey;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  FailureLEDElimination?: boolean;
}
export interface Chip5051BRGBVExtendPropeyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip5051BExtendPropeyEncoded;
  GreenProperty?: Chip5051BExtendPropeyEncoded;
  BlueProperty?: Chip5051BExtendPropeyEncoded;
  VRedProperty?: Chip5051BExtendPropeyEncoded;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  FailureLEDElimination?: boolean;
}
export interface Chip5051BRGBVExtendPropey extends Chip5051BRGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5051BRGBVExtendPropey';
}
export interface Chip5051BRGBVExtendPropeyEncoded extends Chip5051BRGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5051BRGBVExtendPropey';
}
