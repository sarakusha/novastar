import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipIT1505ExtendPropertyBase: t.Type<
  ChipIT1505ExtendPropertyBase,
  ChipIT1505ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RedRegValueConfigFirst: common.UInt16_60543, // #67715
      GreenRegValueConfigFirst: common.UInt16_60543, // #67728
      BlueRegValueConfigFirst: common.UInt16_60543, // #67741
      VRedRegValueConfigFirst: common.UInt16_60543,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #67598
      CureentRedGain: common.UInt16, // #67611
      CureentGreenGain: common.UInt16, // #67624
      CureentBlueGain: common.UInt16, // #67637
      RedShortCirult: common.Int32, // #67650
      GreenShortCirult: common.Int32, // #67663
      BlueShortCirult: common.Int32, // #67676
      PowerSavingMode: common.Int32, // #67689
      PWMAlgorithm: common.Int32,
    }),
  ],
  'ChipIT1505ExtendPropertyBase',
);
/**
 * Codec for {@link ChipIT1505ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67571
 */
export const ChipIT1505ExtendProperty: t.Type<
  ChipIT1505ExtendProperty,
  ChipIT1505ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipIT1505ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipIT1505ExtendProperty') }),
  ],
  'ChipIT1505ExtendProperty',
);
export interface ChipIT1505ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  CureentRedGain?: number;
  CureentGreenGain?: number;
  CureentBlueGain?: number;
  RedShortCirult?: number;
  GreenShortCirult?: number;
  BlueShortCirult?: number;
  PowerSavingMode?: number;
  PWMAlgorithm?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export interface ChipIT1505ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  CureentRedGain?: number;
  CureentGreenGain?: number;
  CureentBlueGain?: number;
  RedShortCirult?: number;
  GreenShortCirult?: number;
  BlueShortCirult?: number;
  PowerSavingMode?: number;
  PWMAlgorithm?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export interface ChipIT1505ExtendProperty extends ChipIT1505ExtendPropertyBase {
  '@_xsi:type'?: 'ChipIT1505ExtendProperty';
}
export interface ChipIT1505ExtendPropertyEncoded extends ChipIT1505ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipIT1505ExtendProperty';
}
