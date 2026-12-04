import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSM16289ExtendProperty } from './ChipSM16289ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipSM16289RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_35, // #4045
      REGREMOVEBADPOINTSLENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipSM16289ExtendProperty, // #4037
      GreenProperty: ChipSM16289ExtendProperty, // #4039
      BlueProperty: ChipSM16289ExtendProperty, // #4041
      VRedProperty: ChipSM16289ExtendProperty, // #4047
      SpecialRegisterAddr: common.UInt32, // #4053
      IsUseNewModule: common.Bool, // #4055
      ChipLibVersion: common.UInt8, // #4057
      ScanType: common.UInt8, // #4059
      RefNumPerVs: common.UInt8, // #4071
      Subfield: common.Int32, // #4083
      SubfieldEn: common.Bool, // #4095
      LowGrayHigh: common.UInt8, // #4107
      LowGrayHighEn: common.Bool, // #4119
      SmartValue: common.UInt8, // #4131
      BlackScreenMode: common.Bool, // #4143
      WisdomEnergyConservation: common.Bool, // #4155
      StandbyMode: common.Bool, // #4167
      TakePhotosOptimization: common.Bool, // #4179
      OpenCircuitCheckEnable: common.Bool, // #4191
      GammaMinValue: common.UInt8, // #4203
      GammaMinen: common.Bool, // #4215
      GclkFreqP1: common.UInt8, // #4227
      GclkFreqP2: common.UInt8, // #4239
      GclkFreqP3: common.UInt8, // #4251
      CurrentCheckLevel: common.UInt8, // #4263
      CustomCoefficient: common.Bool, // #4275
      IsAdvancedMode: common.Bool, // #4287
      SpecialDataLen: common.Int32, // #4299
      PointDetectParameter,
    }),
  ],
  'ChipSM16289RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16289RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16289.decompiled.cs:4034
 */
export const ChipSM16289RGBVExtendProperty = t.intersection(
  [
    ChipSM16289RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16289RGBVExtendProperty') }),
  ],
  'ChipSM16289RGBVExtendProperty',
);
export interface ChipSM16289RGBVExtendProperty extends t.TypeOf<
  typeof ChipSM16289RGBVExtendProperty
> {
  RedProperty?: ChipSM16289ExtendProperty;
  GreenProperty?: ChipSM16289ExtendProperty;
  BlueProperty?: ChipSM16289ExtendProperty;
  VRedProperty?: ChipSM16289ExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
