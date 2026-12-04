import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipGS6112ExtendPropertyBase: t.Type<
  ChipGS6112ExtendPropertyBase,
  ChipGS6112ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RedRegValueConfigFirst: common.UInt16_23, // #830
      GreenRegValueConfigFirst: common.UInt16_23, // #843
      BlueRegValueConfigFirst: common.UInt16_23, // #856
      VRedRegValueConfigFirst: common.UInt16_23,
    }),
    t.partial({
      IsAdvanceModel: common.Bool, // #805
      TurningPointVoltage: common.Int32,
    }),
  ],
  'ChipGS6112ExtendPropertyBase',
);
/**
 * Codec for {@link ChipGS6112ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipGS6112.decompiled.cs:792
 */
export const ChipGS6112ExtendProperty: t.Type<
  ChipGS6112ExtendProperty,
  ChipGS6112ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipGS6112ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipGS6112ExtendProperty') }),
  ],
  'ChipGS6112ExtendProperty',
);
export interface ChipGS6112ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvanceModel?: boolean;
  TurningPointVoltage?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export interface ChipGS6112ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvanceModel?: boolean;
  TurningPointVoltage?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export interface ChipGS6112ExtendProperty extends ChipGS6112ExtendPropertyBase {
  '@_xsi:type'?: 'ChipGS6112ExtendProperty';
}
export interface ChipGS6112ExtendPropertyEncoded extends ChipGS6112ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipGS6112ExtendProperty';
}
