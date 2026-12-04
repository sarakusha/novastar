import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipMBI5038ExtendPropertyBase: t.Type<
  ChipMBI5038ExtendPropertyBase,
  ChipMBI5038ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ThermalShutdown: common.Bool_true,
    }),
    t.partial({
      SwitchSpeed: common.Bool, // #56785
      CurrentSelection: common.UInt8, // #56798
      PowerMode: common.Bool,
    }),
  ],
  'ChipMBI5038ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5038ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56775
 */
export const ChipMBI5038ExtendProperty: t.Type<
  ChipMBI5038ExtendProperty,
  ChipMBI5038ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5038ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5038ExtendProperty') }),
  ],
  'ChipMBI5038ExtendProperty',
);
export interface ChipMBI5038ExtendPropertyBase extends ChipBaseExtendPropey {
  SwitchSpeed?: boolean;
  CurrentSelection?: number;
  PowerMode?: boolean;
  ThermalShutdown: boolean;
}
export type ChipMBI5038ExtendPropertyBaseEncoded = ChipMBI5038ExtendPropertyBase;
export interface ChipMBI5038ExtendProperty extends ChipMBI5038ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5038ExtendProperty';
}
export type ChipMBI5038ExtendPropertyEncoded = ChipMBI5038ExtendProperty;
