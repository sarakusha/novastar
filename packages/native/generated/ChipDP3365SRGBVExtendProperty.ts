import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3365SExtendProperty } from './ChipDP3365SExtendProperty'; // import
export const ChipDP3365SRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegValue300: common.XMLArray(common.UInt16, 'ushort'), // #5197
      AsynchronousRefresh: common.Int32_64, // #5209
      AsynchronousMaxRefresh: common.Int32_128, // #5286
      GammaStepSize: common.UInt8_1, // #5298
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3365SExtendProperty, // #5152
      GreenProperty: ChipDP3365SExtendProperty, // #5154
      BlueProperty: ChipDP3365SExtendProperty, // #5156
      VRedProperty: ChipDP3365SExtendProperty, // #5160
      SpecialRegisterAddr: common.UInt32, // #5166
      IsUseNewModule: common.Bool, // #5168
      ChipLibVersion: common.UInt8, // #5170
      ScanType: common.UInt8, // #5172
      DisplayRefreshRate: common.UInt16, // #5184
      RefunmperEn: common.UInt16, // #5211
      LineGraydepth: common.UInt16, // #5213
      GclkFrequencyCoefficient: common.UInt8, // #5226
      HighGrayIndependentRefresh: common.UInt8, // #5238
      BlackScreenDynamicConserveEnergy: common.UInt8, // #5250
      IsExternalResistor: common.UInt8, // #5262
      RemoveBadPoints: common.Bool, // #5274
      IsGammaDllMode: common.Bool, // #5300
      IsAdvancedMode: common.Bool, // #5302
      IsOpenNoRes: common.Bool, // #5314
      WithourResistantRedGainOne: common.UInt8, // #5326
      WithourResistantGreenGainOne: common.UInt8, // #5338
      WithourResistantBlueGainOne: common.UInt8, // #5350
      FourthDataLen: common.Int32, // #5362
      FourthStartIndex: common.Int32, // #5364
      FourthRegisterAddr: common.Int32, // #5366
      SpecialDataLen: common.Int32, // #5368
      SepcialRegisterAddr: common.UInt32, // #5370
      RomoveBadPointsRedGain: common.UInt8, // #5476
      RomoveBadPointsGreenGain: common.UInt8, // #5488
      RomoveBadPointsBlueGain: common.UInt8, // #5500
      ChipMemberIndex: common.Int32,
    }),
  ],
  'ChipDP3365SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3365SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3365S.decompiled.cs:5149
 */
export const ChipDP3365SRGBVExtendProperty = t.intersection(
  [
    ChipDP3365SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3365SRGBVExtendProperty') }),
  ],
  'ChipDP3365SRGBVExtendProperty',
);
export interface ChipDP3365SRGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3365SRGBVExtendProperty
> {
  RedProperty?: ChipDP3365SExtendProperty;
  GreenProperty?: ChipDP3365SExtendProperty;
  BlueProperty?: ChipDP3365SExtendProperty;
  VRedProperty?: ChipDP3365SExtendProperty;
}
