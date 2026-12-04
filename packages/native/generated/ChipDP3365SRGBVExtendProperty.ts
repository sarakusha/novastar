import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3365SExtendProperty,
  ChipDP3365SExtendPropertyEncoded,
} from './ChipDP3365SExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3365SRGBVExtendPropertyBase: t.Type<
  ChipDP3365SRGBVExtendPropertyBase,
  ChipDP3365SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3365S.decompiled.cs:5151
 */
export const ChipDP3365SRGBVExtendProperty: t.Type<
  ChipDP3365SRGBVExtendProperty,
  ChipDP3365SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3365SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3365SRGBVExtendProperty') }),
  ],
  'ChipDP3365SRGBVExtendProperty',
);
export interface ChipDP3365SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3365SExtendProperty;
  GreenProperty?: ChipDP3365SExtendProperty;
  BlueProperty?: ChipDP3365SExtendProperty;
  VRedProperty?: ChipDP3365SExtendProperty;
  RegValue300: number[];
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  RefunmperEn?: number;
  AsynchronousRefresh: number;
  AsynchronousMaxRefresh: number;
  LineGraydepth?: number;
  GclkFrequencyCoefficient?: number;
  HighGrayIndependentRefresh?: number;
  BlackScreenDynamicConserveEnergy?: number;
  IsExternalResistor?: number;
  RemoveBadPoints?: boolean;
  IsGammaDllMode?: boolean;
  GammaStepSize: number;
  GammaMaxRatio: number;
  IsAdvancedMode?: boolean;
  IsOpenNoRes?: boolean;
  WithourResistantRedGainOne?: number;
  WithourResistantGreenGainOne?: number;
  WithourResistantBlueGainOne?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
  RomoveBadPointsRedGain?: number;
  RomoveBadPointsGreenGain?: number;
  RomoveBadPointsBlueGain?: number;
  ChipMemberIndex?: number;
}
export interface ChipDP3365SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3365SExtendPropertyEncoded;
  GreenProperty?: ChipDP3365SExtendPropertyEncoded;
  BlueProperty?: ChipDP3365SExtendPropertyEncoded;
  VRedProperty?: ChipDP3365SExtendPropertyEncoded;
  RegValue300: number[];
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  DisplayRefreshRate?: number;
  RefunmperEn?: number;
  AsynchronousRefresh: number;
  AsynchronousMaxRefresh: number;
  LineGraydepth?: number;
  GclkFrequencyCoefficient?: number;
  HighGrayIndependentRefresh?: number;
  BlackScreenDynamicConserveEnergy?: number;
  IsExternalResistor?: number;
  RemoveBadPoints?: boolean;
  IsGammaDllMode?: boolean;
  GammaStepSize: number;
  GammaMaxRatio: number;
  IsAdvancedMode?: boolean;
  IsOpenNoRes?: boolean;
  WithourResistantRedGainOne?: number;
  WithourResistantGreenGainOne?: number;
  WithourResistantBlueGainOne?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
  RomoveBadPointsRedGain?: number;
  RomoveBadPointsGreenGain?: number;
  RomoveBadPointsBlueGain?: number;
  ChipMemberIndex?: number;
}
export interface ChipDP3365SRGBVExtendProperty extends ChipDP3365SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3365SRGBVExtendProperty';
}
export interface ChipDP3365SRGBVExtendPropertyEncoded extends ChipDP3365SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3365SRGBVExtendProperty';
}
