import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI6033ExtendProperty,
  ChipMBI6033ExtendPropertyEncoded,
} from './ChipMBI6033ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI6033RGBVExtendPropertyBase: t.Type<
  ChipMBI6033RGBVExtendPropertyBase,
  ChipMBI6033RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI6033ExtendProperty, // #91
      GreenProperty: ChipMBI6033ExtendProperty, // #93
      BlueProperty: ChipMBI6033ExtendProperty, // #95
      IsUseNewModule: common.Bool, // #97
      ChipLibVersion: common.UInt8, // #99
      ICNumber: common.UInt16, // #101
      GclkUnitCycle: common.UInt8, // #114
      FirstDataLen: common.Int32, // #126
      FirstStartIndex: common.Int32, // #128
      FirstRegisterAddr: common.Int32, // #130
      SecondDataLen: common.Int32, // #132
      SecondStartIndex: common.Int32, // #134
      SecondRegisterAddr: common.Int32, // #136
      ThirdDataLen: common.Int32, // #138
      ThirdDataStartIndex: common.Int32, // #140
      ThirdRegisterAddr: common.Int32, // #142
    }),
  ],
  'ChipMBI6033RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI6033RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI6033.decompiled.cs:86
 */
export const ChipMBI6033RGBVExtendProperty: t.Type<
  ChipMBI6033RGBVExtendProperty,
  ChipMBI6033RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI6033RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI6033RGBVExtendProperty') }),
  ],
  'ChipMBI6033RGBVExtendProperty',
);
export interface ChipMBI6033RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI6033ExtendProperty;
  GreenProperty?: ChipMBI6033ExtendProperty;
  BlueProperty?: ChipMBI6033ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ICNumber?: number;
  GclkUnitCycle?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
}
export interface ChipMBI6033RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI6033ExtendPropertyEncoded;
  GreenProperty?: ChipMBI6033ExtendPropertyEncoded;
  BlueProperty?: ChipMBI6033ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ICNumber?: number;
  GclkUnitCycle?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
}
export interface ChipMBI6033RGBVExtendProperty extends ChipMBI6033RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI6033RGBVExtendProperty';
}
export interface ChipMBI6033RGBVExtendPropertyEncoded extends ChipMBI6033RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI6033RGBVExtendProperty';
}
