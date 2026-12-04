import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3364SExtendProperty } from './ChipDP3364SExtendProperty'; // import
export const ChipDP3364SRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      AsynchronousRefresh: common.Int32_64, // #4646
      AsynchronousMaxRefresh: common.Int32_128, // #4722
      GammaStepSize: common.UInt8_1, // #4734
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3364SExtendProperty, // #4607
      GreenProperty: ChipDP3364SExtendProperty, // #4609
      BlueProperty: ChipDP3364SExtendProperty, // #4611
      VRedProperty: ChipDP3364SExtendProperty, // #4613
      SpecialRegisterAddr: common.UInt32, // #4615
      IsUseNewModule: common.Bool, // #4617
      ChipLibVersion: common.UInt8, // #4619
      ScanType: common.UInt8, // #4621
      DisplayRefreshRate: common.UInt16, // #4648
      LineGraydepth: common.UInt16, // #4650
      GclkFrequencyCoefficient: common.UInt8, // #4662
      HighGrayIndependentRefresh: common.UInt8, // #4674
      BlackScreenDynamicConserveEnergy: common.UInt8, // #4686
      IsExternalResistor: common.UInt8, // #4698
      RemoveBadPoints: common.Bool, // #4710
      IsGammaDllMode: common.Bool, // #4736
      IsAdvancedMode: common.Bool, // #4738
      IsOpenNoRes: common.Bool, // #4750
      WithourResistantRedGainOne: common.UInt8, // #4762
      WithourResistantGreenGainOne: common.UInt8, // #4774
      WithourResistantBlueGainOne: common.UInt8, // #4786
      FourthDataLen: common.Int32, // #4798
      FourthStartIndex: common.Int32, // #4800
      FourthRegisterAddr: common.Int32, // #4802
      SpecialDataLen: common.Int32, // #4804
      RomoveBadPointsRedGain: common.UInt8, // #4910
      RomoveBadPointsGreenGain: common.UInt8, // #4922
      RomoveBadPointsBlueGain: common.UInt8,
    }),
  ],
  'ChipDP3364SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3364SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3364S.decompiled.cs:4602
 */
export const ChipDP3364SRGBVExtendProperty = t.intersection(
  [
    ChipDP3364SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3364SRGBVExtendProperty') }),
  ],
  'ChipDP3364SRGBVExtendProperty',
);
export interface ChipDP3364SRGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3364SRGBVExtendProperty
> {
  RedProperty?: ChipDP3364SExtendProperty;
  GreenProperty?: ChipDP3364SExtendProperty;
  BlueProperty?: ChipDP3364SExtendProperty;
  VRedProperty?: ChipDP3364SExtendProperty;
}
