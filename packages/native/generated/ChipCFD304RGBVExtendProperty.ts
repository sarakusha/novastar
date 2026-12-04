import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD304ExtendProperty,
  ChipCFD304ExtendPropertyEncoded,
} from './ChipCFD304ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD304RGBVExtendPropertyBase: t.Type<
  ChipCFD304RGBVExtendPropertyBase,
  ChipCFD304RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD304ExtendProperty, // #1020
      BlueProperty: ChipCFD304ExtendProperty, // #1022
      GreenProperty: ChipCFD304ExtendProperty, // #1024
      VRedProperty: ChipCFD304ExtendProperty, // #1026
      SubField: common.UInt8, // #1028
      GrayDepth: common.UInt8, // #1040
      GrayTime: common.UInt8, // #1052
      Watting: common.UInt8, // #1064
      PowerLow: common.UInt8, // #1076
      ConstantCurrent: common.UInt8, // #1088
      AllGain: common.UInt8, // #1100
      UniformityOptimization: common.UInt8, // #1112
      SubFieldWaitTime: common.UInt8, // #1124
      IsAdvancedMode: common.Bool, // #1136
      IsUseNewModule: common.Bool, // #1148
      SpecialDataLen: common.Int32, // #1150
      SpecialRegisterAddr: common.UInt32, // #1152
    }),
  ],
  'ChipCFD304RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD304RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD304.decompiled.cs:1015
 */
export const ChipCFD304RGBVExtendProperty: t.Type<
  ChipCFD304RGBVExtendProperty,
  ChipCFD304RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD304RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD304RGBVExtendProperty') }),
  ],
  'ChipCFD304RGBVExtendProperty',
);
export interface ChipCFD304RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD304ExtendProperty;
  BlueProperty?: ChipCFD304ExtendProperty;
  GreenProperty?: ChipCFD304ExtendProperty;
  VRedProperty?: ChipCFD304ExtendProperty;
  SubField?: number;
  GrayDepth?: number;
  GrayTime?: number;
  Watting?: number;
  PowerLow?: number;
  ConstantCurrent?: number;
  AllGain?: number;
  UniformityOptimization?: number;
  SubFieldWaitTime?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD304RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD304ExtendPropertyEncoded;
  BlueProperty?: ChipCFD304ExtendPropertyEncoded;
  GreenProperty?: ChipCFD304ExtendPropertyEncoded;
  VRedProperty?: ChipCFD304ExtendPropertyEncoded;
  SubField?: number;
  GrayDepth?: number;
  GrayTime?: number;
  Watting?: number;
  PowerLow?: number;
  ConstantCurrent?: number;
  AllGain?: number;
  UniformityOptimization?: number;
  SubFieldWaitTime?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD304RGBVExtendProperty extends ChipCFD304RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD304RGBVExtendProperty';
}
export interface ChipCFD304RGBVExtendPropertyEncoded extends ChipCFD304RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD304RGBVExtendProperty';
}
