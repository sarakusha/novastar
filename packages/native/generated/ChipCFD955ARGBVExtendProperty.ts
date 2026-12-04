import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD955AExtendProperty,
  ChipCFD955AExtendPropertyEncoded,
} from './ChipCFD955AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD955ARGBVExtendPropertyBase: t.Type<
  ChipCFD955ARGBVExtendPropertyBase,
  ChipCFD955ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD955AExtendProperty, // #4150
      GreenProperty: ChipCFD955AExtendProperty, // #4152
      BlueProperty: ChipCFD955AExtendProperty, // #4154
      VRedProperty: ChipCFD955AExtendProperty, // #4156
      SubField: common.UInt8, // #4181
      GrayDepth: common.UInt8, // #4202
      IsAdvancedMode: common.Bool, // #4226
      IsUseNewModule: common.Bool, // #4238
      PLLFreqDivision: common.UInt8, // #4240
      PLLFreqDoubling: common.UInt8, // #4254
      SpecialDataLen: common.Int32, // #4339
      SpecialRegisterAddr: common.UInt32, // #4341
    }),
  ],
  'ChipCFD955ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955A.decompiled.cs:4143
 */
export const ChipCFD955ARGBVExtendProperty: t.Type<
  ChipCFD955ARGBVExtendProperty,
  ChipCFD955ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD955ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955ARGBVExtendProperty') }),
  ],
  'ChipCFD955ARGBVExtendProperty',
);
export interface ChipCFD955ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD955AExtendProperty;
  GreenProperty?: ChipCFD955AExtendProperty;
  BlueProperty?: ChipCFD955AExtendProperty;
  VRedProperty?: ChipCFD955AExtendProperty;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD955ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD955AExtendPropertyEncoded;
  GreenProperty?: ChipCFD955AExtendPropertyEncoded;
  BlueProperty?: ChipCFD955AExtendPropertyEncoded;
  VRedProperty?: ChipCFD955AExtendPropertyEncoded;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD955ARGBVExtendProperty extends ChipCFD955ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD955ARGBVExtendProperty';
}
export interface ChipCFD955ARGBVExtendPropertyEncoded extends ChipCFD955ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD955ARGBVExtendProperty';
}
