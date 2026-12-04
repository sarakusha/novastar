import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3246ExtendProperty } from './ChipDP3246ExtendProperty'; // import
export const ChipDP3246RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipDP3246ExtendProperty, // #4743
      GreenProperty: ChipDP3246ExtendProperty, // #4745
      BlueProperty: ChipDP3246ExtendProperty, // #4747
      VRedProperty: ChipDP3246ExtendProperty, // #4749
      ClkDataTransMode: common.UInt8, // #4753
      BlackScreenEnergySaving: common.Bool, // #4767
      EnableToRemoveBadPoints: common.Bool, // #4781
      IsAdvancedMode: common.Bool, // #4795
      IsUseNewModule: common.Bool, // #4807
      ChipLibVersion: common.UInt8, // #4809
      FirstDataLen: common.Int32, // #4811
      FirstStartIndex: common.Int32, // #4813
      FirstRegisterAddr: common.Int32, // #4815
      SecondDataLen: common.Int32, // #4817
      SecondStartIndex: common.Int32, // #4819
      SecondRegisterAddr: common.Int32, // #4821
      ThirdDataLen: common.Int32, // #4823
      ThirdDataStartIndex: common.Int32, // #4825
      ThirdRegisterAddr: common.Int32, // #4827
      FourthDataLen: common.Int32, // #4829
      FourthStartIndex: common.Int32, // #4831
      FourthRegisterAddr: common.Int32, // #4833
      ErrRedGain: common.Int32, // #4906
      ErrGreenGain: common.Int32, // #4918
      ErrBlueGain: common.Int32, // #4930
      ErrVRedGain: common.Int32, // #4942
    }),
  ],
  'ChipDP3246RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246.decompiled.cs:4738
 */
export const ChipDP3246RGBVExtendProperty = t.intersection(
  [
    ChipDP3246RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246RGBVExtendProperty') }),
  ],
  'ChipDP3246RGBVExtendProperty',
);
export interface ChipDP3246RGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3246RGBVExtendProperty
> {
  RedProperty?: ChipDP3246ExtendProperty;
  GreenProperty?: ChipDP3246ExtendProperty;
  BlueProperty?: ChipDP3246ExtendProperty;
  VRedProperty?: ChipDP3246ExtendProperty;
}
