import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5353ExtendProperty, Chip5353ExtendPropertyEncoded } from './Chip5353ExtendProperty'; // import
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const Chip5353RGBVExtendPropeyBase: t.Type<
  Chip5353RGBVExtendPropeyBase,
  Chip5353RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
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
  'Chip5353RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5353RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:55772
 */
export const Chip5353RGBVExtendPropey: t.Type<
  Chip5353RGBVExtendPropey,
  Chip5353RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5353RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5353RGBVExtendPropey') }),
  ],
  'Chip5353RGBVExtendPropey',
);
export interface Chip5353RGBVExtendPropeyBase extends Chip5152ExtendPropertyBase {
  RedProperty?: Chip5353ExtendProperty;
  GreenProperty?: Chip5353ExtendProperty;
  BlueProperty?: Chip5353ExtendProperty;
  VRedProperty?: Chip5353ExtendProperty;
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
export interface Chip5353RGBVExtendPropeyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  RedProperty?: Chip5353ExtendPropertyEncoded;
  GreenProperty?: Chip5353ExtendPropertyEncoded;
  BlueProperty?: Chip5353ExtendPropertyEncoded;
  VRedProperty?: Chip5353ExtendPropertyEncoded;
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
export interface Chip5353RGBVExtendPropey extends Chip5353RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5353RGBVExtendPropey';
}
export interface Chip5353RGBVExtendPropeyEncoded extends Chip5353RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5353RGBVExtendPropey';
}
