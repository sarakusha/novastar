import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip9748ExtendPropertyBase: t.Type<
  Chip9748ExtendPropertyBase,
  Chip9748ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      LastGhostAbatement2: common.UInt8_2,
    }),
    t.partial({
      CurrentSet1: common.UInt8, // #55016
      CurrentSet2: common.UInt8, // #55029
      CurrentSet3: common.UInt8, // #55042
      CurrentGain: common.UInt8, // #55055
      LowGrayscaleCompensation: common.UInt8, // #55068
      FirstScanCompensation: common.UInt8, // #55081
      CompensationMode: common.UInt8, // #55094
      NextGhostAbatement: common.UInt8, // #55107
      Adjustment: common.UInt8, // #55120
      LastGhostAbatement1: common.UInt8, // #55146
      FailureLEDElimination: common.UInt8,
    }),
  ],
  'Chip9748ExtendPropertyBase',
);
/**
 * Codec for {@link Chip9748ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:54990
 */
export const Chip9748ExtendProperty: t.Type<
  Chip9748ExtendProperty,
  Chip9748ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip9748ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip9748ExtendProperty') })],
  'Chip9748ExtendProperty',
);
export interface Chip9748ExtendPropertyBase extends ChipBaseExtendPropey {
  CurrentSet1?: number;
  CurrentSet2?: number;
  CurrentSet3?: number;
  CurrentGain?: number;
  LowGrayscaleCompensation?: number;
  FirstScanCompensation?: number;
  CompensationMode?: number;
  NextGhostAbatement?: number;
  Adjustment?: number;
  LastGhostAbatement1?: number;
  LastGhostAbatement2: number;
  FailureLEDElimination?: number;
}
export type Chip9748ExtendPropertyBaseEncoded = Chip9748ExtendPropertyBase;
export interface Chip9748ExtendProperty extends Chip9748ExtendPropertyBase {
  '@_xsi:type'?: 'Chip9748ExtendProperty';
}
export type Chip9748ExtendPropertyEncoded = Chip9748ExtendProperty;
