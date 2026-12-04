import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  Chip5153ExtendPropertyBase,
  Chip5153ExtendPropertyBaseEncoded,
} from './Chip5153ExtendProperty';
export const Chip5155ExtendPropertyBase: t.Type<
  Chip5155ExtendPropertyBase,
  Chip5155ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5153ExtendPropertyBase,
    t.partial({
      OptimizationEnable: common.Bool, // #59009
      GammaPresetType: common.UInt8, // #59022
    }),
  ],
  'Chip5155ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5155ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59004
 */
export const Chip5155ExtendProperty: t.Type<
  Chip5155ExtendProperty,
  Chip5155ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5155ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5155ExtendProperty') })],
  'Chip5155ExtendProperty',
);
export interface Chip5155ExtendPropertyBase extends Chip5153ExtendPropertyBase {
  OptimizationEnable?: boolean;
  GammaPresetType?: number;
}
export interface Chip5155ExtendPropertyBaseEncoded extends Chip5153ExtendPropertyBaseEncoded {
  OptimizationEnable?: boolean;
  GammaPresetType?: number;
}
export interface Chip5155ExtendProperty extends Chip5155ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5155ExtendProperty';
}
export interface Chip5155ExtendPropertyEncoded extends Chip5155ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5155ExtendProperty';
}
