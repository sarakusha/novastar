import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI6033ExtendPropertyBase: t.Type<
  ChipMBI6033ExtendPropertyBase,
  ChipMBI6033ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      FirstReg: common.UInt16, // #42
      SecondReg: common.UInt16, // #44
      ThirdReg: common.UInt16, // #46
      IsUseNewModule: common.Bool, // #48
      ChipLibVersion: common.UInt8, // #50
    }),
  ],
  'ChipMBI6033ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI6033ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI6033.decompiled.cs:41
 */
export const ChipMBI6033ExtendProperty: t.Type<
  ChipMBI6033ExtendProperty,
  ChipMBI6033ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI6033ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI6033ExtendProperty') }),
  ],
  'ChipMBI6033ExtendProperty',
);
export interface ChipMBI6033ExtendPropertyBase extends ChipBaseExtendPropey {
  FirstReg?: number;
  SecondReg?: number;
  ThirdReg?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipMBI6033ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  FirstReg?: number;
  SecondReg?: number;
  ThirdReg?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipMBI6033ExtendProperty extends ChipMBI6033ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI6033ExtendProperty';
}
export interface ChipMBI6033ExtendPropertyEncoded extends ChipMBI6033ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI6033ExtendProperty';
}
