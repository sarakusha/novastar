import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD955BExtendProperty,
  ChipCFD955BExtendPropertyEncoded,
} from './ChipCFD955BExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD955BRGBVExtendPropertyBase: t.Type<
  ChipCFD955BRGBVExtendPropertyBase,
  ChipCFD955BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD955BExtendProperty, // #3628
      GreenProperty: ChipCFD955BExtendProperty, // #3630
      BlueProperty: ChipCFD955BExtendProperty, // #3632
      VRedProperty: ChipCFD955BExtendProperty, // #3634
      GclkToDclkNum: common.UInt8, // #3642
      SubField: common.UInt8, // #3671
      GrayDepth: common.UInt8, // #3692
      IsAdvancedMode: common.Bool, // #3706
      IsUseNewModule: common.Bool, // #3718
      PLLFreqDivision: common.UInt8, // #3720
      PLLFreqDoubling: common.UInt8, // #3734
      GrayClkSelect: common.UInt8, // #3748
      SpecialDataLen: common.Int32, // #3833
      SpecialRegisterAddr: common.UInt32, // #3835
    }),
  ],
  'ChipCFD955BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955B.decompiled.cs:3623
 */
export const ChipCFD955BRGBVExtendProperty: t.Type<
  ChipCFD955BRGBVExtendProperty,
  ChipCFD955BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD955BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955BRGBVExtendProperty') }),
  ],
  'ChipCFD955BRGBVExtendProperty',
);
export interface ChipCFD955BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD955BExtendProperty;
  GreenProperty?: ChipCFD955BExtendProperty;
  BlueProperty?: ChipCFD955BExtendProperty;
  VRedProperty?: ChipCFD955BExtendProperty;
  GclkToDclkNum?: number;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GrayClkSelect?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD955BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD955BExtendPropertyEncoded;
  GreenProperty?: ChipCFD955BExtendPropertyEncoded;
  BlueProperty?: ChipCFD955BExtendPropertyEncoded;
  VRedProperty?: ChipCFD955BExtendPropertyEncoded;
  GclkToDclkNum?: number;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GrayClkSelect?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD955BRGBVExtendProperty extends ChipCFD955BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD955BRGBVExtendProperty';
}
export interface ChipCFD955BRGBVExtendPropertyEncoded extends ChipCFD955BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD955BRGBVExtendProperty';
}
