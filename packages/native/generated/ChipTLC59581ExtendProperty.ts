import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTLC59581ExtendPropertyBase: t.Type<
  ChipTLC59581ExtendPropertyBase,
  ChipTLC59581ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      GlobalBrightness: common.UInt8_4, // #63693
      RedGain: common.UInt16_256, // #63706
      GreenGain: common.UInt16_256, // #63719
      BlueGain: common.UInt16_256, // #63797
      SetTD0: common.UInt8_1, // #63836
      GamaValue: common.UInt8_255, // #63849
      RedNegVoltageCtrl: common.UInt8_3, // #63861
      GreenNegVoltageCtrl: common.UInt8_3, // #63874
      BlueNegVoltageCtrl: common.UInt8_3,
    }),
    t.partial({
      RedInhibitoryControlEMI: common.Bool, // #63745
      GreenInhibitoryControlEMI: common.Bool, // #63758
      BlueInhibitoryControlEMI: common.Bool, // #63771
      PrechargeModeControl: common.UInt8, // #63784
      CaterpillarElimination: common.UInt8, // #63810
      EdgeSetGCLK: common.UInt8, // #63823
      PWMModelSelecte: common.Bool, // #63887
      RedInterference: common.UInt8, // #63900
      GreenInterference: common.UInt8, // #63913
      BlueInterference: common.UInt8, // #63926
      HardwarePar: common.UInt8, // #63939
      PowerSavingModeSettings: common.Bool, // #63952
      RedLowGrayscaleUniformity: common.UInt8, // #63965
      GreenLowGrayscaleUniformity: common.UInt8, // #63978
      BlueLowGrayscaleUniformity: common.UInt8, // #63991
      HighLightInterference: common.Bool,
    }),
  ],
  'ChipTLC59581ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC59581ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63642
 */
export const ChipTLC59581ExtendProperty: t.Type<
  ChipTLC59581ExtendProperty,
  ChipTLC59581ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC59581ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC59581ExtendProperty') }),
  ],
  'ChipTLC59581ExtendProperty',
);
export interface ChipTLC59581ExtendPropertyBase extends ChipBaseExtendPropey {
  GlobalBrightness: number;
  RedGain: number;
  GreenGain: number;
  BlueGain: number;
  RedInhibitoryControlEMI?: boolean;
  GreenInhibitoryControlEMI?: boolean;
  BlueInhibitoryControlEMI?: boolean;
  PrechargeModeControl?: number;
  CaterpillarElimination?: number;
  SetTD0: number;
  EdgeSetGCLK?: number;
  PWMModelSelecte?: boolean;
  GamaValue: number;
  RedNegVoltageCtrl: number;
  GreenNegVoltageCtrl: number;
  BlueNegVoltageCtrl: number;
  RedInterference?: number;
  GreenInterference?: number;
  BlueInterference?: number;
  HardwarePar?: number;
  PowerSavingModeSettings?: boolean;
  RedLowGrayscaleUniformity?: number;
  GreenLowGrayscaleUniformity?: number;
  BlueLowGrayscaleUniformity?: number;
  HighLightInterference?: boolean;
}
export interface ChipTLC59581ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  GlobalBrightness: number;
  RedGain: number;
  GreenGain: number;
  BlueGain: number;
  RedInhibitoryControlEMI?: boolean;
  GreenInhibitoryControlEMI?: boolean;
  BlueInhibitoryControlEMI?: boolean;
  PrechargeModeControl?: number;
  CaterpillarElimination?: number;
  SetTD0: number;
  EdgeSetGCLK?: number;
  PWMModelSelecte?: boolean;
  GamaValue: number;
  RedNegVoltageCtrl: number;
  GreenNegVoltageCtrl: number;
  BlueNegVoltageCtrl: number;
  RedInterference?: number;
  GreenInterference?: number;
  BlueInterference?: number;
  HardwarePar?: number;
  PowerSavingModeSettings?: boolean;
  RedLowGrayscaleUniformity?: number;
  GreenLowGrayscaleUniformity?: number;
  BlueLowGrayscaleUniformity?: number;
  HighLightInterference?: boolean;
}
export interface ChipTLC59581ExtendProperty extends ChipTLC59581ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC59581ExtendProperty';
}
export interface ChipTLC59581ExtendPropertyEncoded extends ChipTLC59581ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTLC59581ExtendProperty';
}
