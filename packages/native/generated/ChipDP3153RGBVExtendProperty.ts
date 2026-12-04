import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3153ExtendProperty } from './ChipDP3153ExtendProperty'; // import
export const ChipDP3153RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      AsynchronousMaxRefresh: common.Int32_64, // #3855
      GammaStepSize: common.UInt8_1, // #3867
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3153ExtendProperty, // #3738
      GreenProperty: ChipDP3153ExtendProperty, // #3740
      BlueProperty: ChipDP3153ExtendProperty, // #3742
      VRedProperty: ChipDP3153ExtendProperty, // #3744
      SpecialRegisterAddr: common.UInt32, // #3750
      IsUseNewModule: common.Bool, // #3752
      ChipLibVersion: common.UInt8, // #3754
      ScanType: common.UInt8, // #3756
      DisplayRefreshRate: common.UInt16, // #3781
      LineGraydepth: common.UInt16, // #3783
      GclkFrequencyCoefficient: common.UInt8, // #3795
      HighGrayIndependentRefresh: common.UInt8, // #3807
      BlackScreenDynamicConserveEnergy: common.UInt8, // #3819
      IsExternalResistor: common.UInt8, // #3831
      RemoveBadPoints: common.Bool, // #3843
      IsGammaDllMode: common.Bool, // #3869
      IsAdvancedMode: common.Bool, // #3871
      FourthDataLen: common.Int32, // #3883
      FourthStartIndex: common.Int32, // #3885
      FourthRegisterAddr: common.Int32, // #3887
      SpecialDataLen: common.Int32, // #3889
      SepcialRegisterAddr: common.UInt32, // #3891
      RomoveBadPointsRedGain: common.Int32, // #3945
      RomoveBadPointsGreenGain: common.Int32, // #3947
      RomoveBadPointsBlueGain: common.Int32, // #3949
      RomoveBadPointsVRedGain: common.Int32,
    }),
  ],
  'ChipDP3153RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3153RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3153.decompiled.cs:3735
 */
export const ChipDP3153RGBVExtendProperty = t.intersection(
  [
    ChipDP3153RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3153RGBVExtendProperty') }),
  ],
  'ChipDP3153RGBVExtendProperty',
);
export interface ChipDP3153RGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3153RGBVExtendProperty
> {
  RedProperty?: ChipDP3153ExtendProperty;
  GreenProperty?: ChipDP3153ExtendProperty;
  BlueProperty?: ChipDP3153ExtendProperty;
  VRedProperty?: ChipDP3153ExtendProperty;
}
