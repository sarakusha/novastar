import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip9348ExtendPropertyBase: t.Type<
  Chip9348ExtendPropertyBase,
  Chip9348ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      CurrentSet1: common.UInt8, // #54515
      CurrentSet2: common.UInt8, // #54528
      CurrentGain: common.UInt8, // #54541
      LowGrayscaleCompensation: common.UInt8, // #54554
      FirstScanCompensation: common.UInt8, // #54567
      CompensationMode: common.UInt8, // #54580
      CurrentSet3: common.UInt8, // #54593
      NextGhostAbatement: common.UInt8, // #54606
      Adjustment: common.UInt8, // #54619
    }),
  ],
  'Chip9348ExtendPropertyBase',
);
/**
 * Codec for {@link Chip9348ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:54496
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
export type Chip9348ExtendPropertyBaseEncoded = Chip9348ExtendPropertyBase;
export interface Chip9348ExtendProperty extends Chip9348ExtendPropertyBase {
  '@_xsi:type'?: 'Chip9348ExtendProperty';
}
export type Chip9348ExtendPropertyEncoded = Chip9348ExtendProperty;
