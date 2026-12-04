import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip9348ExtendPropertyBase: t.Type<
  Chip9348ExtendPropertyBase,
  Chip9348ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      CurrentSet1: common.UInt8, // #56906
      CurrentSet2: common.UInt8, // #56919
      CurrentGain: common.UInt8, // #56932
      LowGrayscaleCompensation: common.UInt8, // #56945
      FirstScanCompensation: common.UInt8, // #56958
      CompensationMode: common.UInt8, // #56971
      CurrentSet3: common.UInt8, // #56984
      NextGhostAbatement: common.UInt8, // #56997
      Adjustment: common.UInt8, // #57010
    }),
  ],
  'Chip9348ExtendPropertyBase',
);
/**
 * Codec for {@link Chip9348ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56887
 */
export const Chip9348ExtendProperty: t.Type<
  Chip9348ExtendProperty,
  Chip9348ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip9348ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip9348ExtendProperty') })],
  'Chip9348ExtendProperty',
);
export interface Chip9348ExtendPropertyBase extends ChipBaseExtendPropey {
  CurrentSet1?: number;
  CurrentSet2?: number;
  CurrentGain?: number;
  LowGrayscaleCompensation?: number;
  FirstScanCompensation?: number;
  CompensationMode?: number;
  CurrentSet3?: number;
  NextGhostAbatement?: number;
  Adjustment?: number;
}
export interface Chip9348ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  CurrentSet1?: number;
  CurrentSet2?: number;
  CurrentGain?: number;
  LowGrayscaleCompensation?: number;
  FirstScanCompensation?: number;
  CompensationMode?: number;
  CurrentSet3?: number;
  NextGhostAbatement?: number;
  Adjustment?: number;
}
export interface Chip9348ExtendProperty extends Chip9348ExtendPropertyBase {
  '@_xsi:type'?: 'Chip9348ExtendProperty';
}
export interface Chip9348ExtendPropertyEncoded extends Chip9348ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip9348ExtendProperty';
}
