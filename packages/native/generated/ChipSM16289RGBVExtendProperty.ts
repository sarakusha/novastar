import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16289ExtendProperty,
  ChipSM16289ExtendPropertyEncoded,
} from './ChipSM16289ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16289RGBVExtendPropertyBase: t.Type<
  ChipSM16289RGBVExtendPropertyBase,
  ChipSM16289RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_35, // #4101
      REGREMOVEBADPOINTSLENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipSM16289ExtendProperty, // #4093
      GreenProperty: ChipSM16289ExtendProperty, // #4095
      BlueProperty: ChipSM16289ExtendProperty, // #4097
      VRedProperty: ChipSM16289ExtendProperty, // #4103
      SpecialRegisterAddr: common.UInt32, // #4109
      IsUseNewModule: common.Bool, // #4111
      ChipLibVersion: common.UInt8, // #4113
      ScanType: common.UInt8, // #4115
      RefNumPerVs: common.UInt8, // #4127
      Subfield: common.Int32, // #4139
      SubfieldEn: common.Bool, // #4151
      LowGrayHigh: common.UInt8, // #4163
      LowGrayHighEn: common.Bool, // #4175
      SmartValue: common.UInt8, // #4187
      BlackScreenMode: common.Bool, // #4199
      WisdomEnergyConservation: common.Bool, // #4211
      StandbyMode: common.Bool, // #4223
      TakePhotosOptimization: common.Bool, // #4235
      OpenCircuitCheckEnable: common.Bool, // #4247
      GammaMinValue: common.UInt8, // #4259
      GammaMinen: common.Bool, // #4271
      GclkFreqP1: common.UInt8, // #4283
      GclkFreqP2: common.UInt8, // #4295
      GclkFreqP3: common.UInt8, // #4307
      CurrentCheckLevel: common.UInt8, // #4319
      CustomCoefficient: common.Bool, // #4331
      IsAdvancedMode: common.Bool, // #4343
      SpecialDataLen: common.Int32, // #4355
      PointDetectParameter,
    }),
  ],
  'ChipSM16289RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16289RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16289.decompiled.cs:4092
 */
export const ChipSM16289RGBVExtendProperty: t.Type<
  ChipSM16289RGBVExtendProperty,
  ChipSM16289RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16289RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16289RGBVExtendProperty') }),
  ],
  'ChipSM16289RGBVExtendProperty',
);
export interface ChipSM16289RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSM16289ExtendProperty;
  GreenProperty?: ChipSM16289ExtendProperty;
  BlueProperty?: ChipSM16289ExtendProperty;
  VRedProperty?: ChipSM16289ExtendProperty;
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  Subfield?: number;
  SubfieldEn?: boolean;
  LowGrayHigh?: number;
  LowGrayHighEn?: boolean;
  SmartValue?: number;
  BlackScreenMode?: boolean;
  WisdomEnergyConservation?: boolean;
  StandbyMode?: boolean;
  TakePhotosOptimization?: boolean;
  OpenCircuitCheckEnable?: boolean;
  GammaMinValue?: number;
  GammaMinen?: boolean;
  GclkFreqP1?: number;
  GclkFreqP2?: number;
  GclkFreqP3?: number;
  CurrentCheckLevel?: number;
  CustomCoefficient?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipSM16289RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSM16289ExtendPropertyEncoded;
  GreenProperty?: ChipSM16289ExtendPropertyEncoded;
  BlueProperty?: ChipSM16289ExtendPropertyEncoded;
  VRedProperty?: ChipSM16289ExtendPropertyEncoded;
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  Subfield?: number;
  SubfieldEn?: boolean;
  LowGrayHigh?: number;
  LowGrayHighEn?: boolean;
  SmartValue?: number;
  BlackScreenMode?: boolean;
  WisdomEnergyConservation?: boolean;
  StandbyMode?: boolean;
  TakePhotosOptimization?: boolean;
  OpenCircuitCheckEnable?: boolean;
  GammaMinValue?: number;
  GammaMinen?: boolean;
  GclkFreqP1?: number;
  GclkFreqP2?: number;
  GclkFreqP3?: number;
  CurrentCheckLevel?: number;
  CustomCoefficient?: boolean;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipSM16289RGBVExtendProperty extends ChipSM16289RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16289RGBVExtendProperty';
}
export interface ChipSM16289RGBVExtendPropertyEncoded extends ChipSM16289RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16289RGBVExtendProperty';
}
