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
      RedProperty: Chip5354ExtendProperty, // #58644
      GreenProperty: Chip5354ExtendProperty, // #58646
      BlueProperty: Chip5354ExtendProperty, // #58648
      VRedProperty: Chip5354ExtendProperty, // #58650
      GlobalCurrentGainConst: common.UInt8, // #58699
      FailureLEDElimination: common.Bool, // #58712
      EnableLowImprovement: common.Bool, // #58725
      LowImprovementFirst: common.UInt8, // #58738
      LowImprovementTwo: common.UInt8, // #58751
      EnableLowAshUniformity: common.Bool, // #58764
      EnableEnergyConserve: common.Bool, // #58777
      EnableGCLKMutiplier: common.Bool, // #58790
      RedRegValueConfigThird: common.UInt16, // #58803
      GreenRegValueConfigThird: common.UInt16, // #58816
      BlueRegValueConfigThird: common.UInt16, // #58829
      VRedRegValueConfigThird: common.UInt16, // #58842
      RedRegValueConfigSpecial: common.UInt16, // #58855
      GreenRegValueConfigSpecial: common.UInt16, // #58868
      BlueRegValueConfigSpecial: common.UInt16, // #58881
      VRedRegValueConfigSpecial: common.UInt16,
    }),
  ],
  'Chip5354RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5354RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58643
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
