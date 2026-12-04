import * as t from 'io-ts';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const CabinetToolChipExtendPropertyBase: t.Type<
  CabinetToolChipExtendPropertyBase,
  CabinetToolChipExtendPropertyBaseEncoded,
  unknown
> = t.intersection([ChipBaseExtendPropey, t.partial({})], 'CabinetToolChipExtendPropertyBase');
/**
 * Codec for {@link CabinetToolChipExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.CabinetToolChip.decompiled.cs:204
 */
export const CabinetToolChipExtendProperty: t.Type<
  CabinetToolChipExtendProperty,
  CabinetToolChipExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    CabinetToolChipExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('CabinetToolChipExtendProperty') }),
  ],
  'CabinetToolChipExtendProperty',
);
export interface CabinetToolChipExtendPropertyBase extends ChipBaseExtendPropey {}
export interface CabinetToolChipExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {}
export interface CabinetToolChipExtendProperty extends CabinetToolChipExtendPropertyBase {
  '@_xsi:type'?: 'CabinetToolChipExtendProperty';
}
export interface CabinetToolChipExtendPropertyEncoded extends CabinetToolChipExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'CabinetToolChipExtendProperty';
}
