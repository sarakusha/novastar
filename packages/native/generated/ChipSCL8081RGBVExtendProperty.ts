import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSCL8081ExtendProperty,
  ChipSCL8081ExtendPropertyEncoded,
} from './ChipSCL8081ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSCL8081RGBVExtendPropertyBase: t.Type<
  ChipSCL8081RGBVExtendPropertyBase,
  ChipSCL8081RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ModelsType: common.UInt8_0, // #910
      ChaPin: common.Int32_60, // #912
      Refershs: common.UInt8_32, // #914
      REG_LENGTH: common.Int32_12,
    }),
    t.partial({
      RedProperty: ChipSCL8081ExtendProperty, // #918
      GreenProperty: ChipSCL8081ExtendProperty, // #920
      BlueProperty: ChipSCL8081ExtendProperty, // #922
      VRedProperty: ChipSCL8081ExtendProperty, // #924
      IsUseNewModule: common.Bool, // #926
      ChipLibVersion: common.UInt8, // #928
      ScanCount: common.UInt8, // #930
      SpecialDataLen: common.Int32, // #942
      SpecialRegisterAddr: common.UInt32, // #944
      RedGain: common.Int32, // #946
      GreenGain: common.Int32, // #959
      BlueGain: common.Int32, // #972
      RedGainT: common.Int32, // #985
      GreenGainT: common.Int32, // #997
      BlueGainT: common.Int32, // #1009
      RedGainB: common.Int32, // #1021
      GreenGainB: common.Int32, // #1033
      BlueGainB: common.Int32,
    }),
  ],
  'ChipSCL8081RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8081RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSCL8081.decompiled.cs:909
 */
export const ChipSCL8081RGBVExtendProperty: t.Type<
  ChipSCL8081RGBVExtendProperty,
  ChipSCL8081RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSCL8081RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8081RGBVExtendProperty') }),
  ],
  'ChipSCL8081RGBVExtendProperty',
);
export interface ChipSCL8081RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  ModelsType: number;
  ChaPin: number;
  Refershs: number;
  REG_LENGTH: number;
  RedProperty?: ChipSCL8081ExtendProperty;
  GreenProperty?: ChipSCL8081ExtendProperty;
  BlueProperty?: ChipSCL8081ExtendProperty;
  VRedProperty?: ChipSCL8081ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanCount?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
  RedGainT?: number;
  GreenGainT?: number;
  BlueGainT?: number;
  RedGainB?: number;
  GreenGainB?: number;
  BlueGainB?: number;
}
export interface ChipSCL8081RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ModelsType: number;
  ChaPin: number;
  Refershs: number;
  REG_LENGTH: number;
  RedProperty?: ChipSCL8081ExtendPropertyEncoded;
  GreenProperty?: ChipSCL8081ExtendPropertyEncoded;
  BlueProperty?: ChipSCL8081ExtendPropertyEncoded;
  VRedProperty?: ChipSCL8081ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanCount?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RedGain?: number;
  GreenGain?: number;
  BlueGain?: number;
  RedGainT?: number;
  GreenGainT?: number;
  BlueGainT?: number;
  RedGainB?: number;
  GreenGainB?: number;
  BlueGainB?: number;
}
export interface ChipSCL8081RGBVExtendProperty extends ChipSCL8081RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8081RGBVExtendProperty';
}
export interface ChipSCL8081RGBVExtendPropertyEncoded extends ChipSCL8081RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSCL8081RGBVExtendProperty';
}
