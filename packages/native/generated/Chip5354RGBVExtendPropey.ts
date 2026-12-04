import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5354ExtendProperty, Chip5354ExtendPropertyEncoded } from './Chip5354ExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip5354RGBVExtendPropeyBase: t.Type<
  Chip5354RGBVExtendPropeyBase,
  Chip5354RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.type({
      GlobalCurrentGainAdjust: common.UInt8_5,
    }),
    t.partial({
      RedProperty: Chip5354ExtendProperty, // #56253
      GreenProperty: Chip5354ExtendProperty, // #56255
      BlueProperty: Chip5354ExtendProperty, // #56257
      VRedProperty: Chip5354ExtendProperty, // #56259
      GlobalCurrentGainConst: common.UInt8, // #56308
      FailureLEDElimination: common.Bool, // #56321
      EnableLowImprovement: common.Bool, // #56334
      LowImprovementFirst: common.UInt8, // #56347
      LowImprovementTwo: common.UInt8, // #56360
      EnableLowAshUniformity: common.Bool, // #56373
      EnableEnergyConserve: common.Bool, // #56386
      EnableGCLKMutiplier: common.Bool, // #56399
      RedRegValueConfigThird: common.UInt16, // #56412
      GreenRegValueConfigThird: common.UInt16, // #56425
      BlueRegValueConfigThird: common.UInt16, // #56438
      VRedRegValueConfigThird: common.UInt16, // #56451
      RedRegValueConfigSpecial: common.UInt16, // #56464
      GreenRegValueConfigSpecial: common.UInt16, // #56477
      BlueRegValueConfigSpecial: common.UInt16, // #56490
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip5354RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5354RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56251
 */
export const Chip5354RGBVExtendPropey: t.Type<
  Chip5354RGBVExtendPropey,
  Chip5354RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5354RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5354RGBVExtendPropey') }),
  ],
  'Chip5354RGBVExtendPropey',
);
export interface Chip5354RGBVExtendPropeyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip5354ExtendProperty;
  GreenProperty?: Chip5354ExtendProperty;
  BlueProperty?: Chip5354ExtendProperty;
  VRedProperty?: Chip5354ExtendProperty;
  GlobalCurrentGainConst?: number;
  GlobalCurrentGainAdjust: number;
  FailureLEDElimination?: boolean;
  EnableLowImprovement?: boolean;
  LowImprovementFirst?: number;
  LowImprovementTwo?: number;
  EnableLowAshUniformity?: boolean;
  EnableEnergyConserve?: boolean;
  EnableGCLKMutiplier?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip5354RGBVExtendPropeyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip5354ExtendPropertyEncoded;
  GreenProperty?: Chip5354ExtendPropertyEncoded;
  BlueProperty?: Chip5354ExtendPropertyEncoded;
  VRedProperty?: Chip5354ExtendPropertyEncoded;
  GlobalCurrentGainConst?: number;
  GlobalCurrentGainAdjust: number;
  FailureLEDElimination?: boolean;
  EnableLowImprovement?: boolean;
  LowImprovementFirst?: number;
  LowImprovementTwo?: number;
  EnableLowAshUniformity?: boolean;
  EnableEnergyConserve?: boolean;
  EnableGCLKMutiplier?: boolean;
  RedRegValueConfigThird?: number;
  GreenRegValueConfigThird?: number;
  BlueRegValueConfigThird?: number;
  VRedRegValueConfigThird?: number;
  RedRegValueConfigSpecial?: number;
  GreenRegValueConfigSpecial?: number;
  BlueRegValueConfigSpecial?: number;
  VRedRegValueConfigSpecial?: number;
}
export interface Chip5354RGBVExtendPropey extends Chip5354RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5354RGBVExtendPropey';
}
export interface Chip5354RGBVExtendPropeyEncoded extends Chip5354RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5354RGBVExtendPropey';
}
