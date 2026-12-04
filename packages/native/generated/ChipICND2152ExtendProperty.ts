import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipICND2152ExtendPropertyBase: t.Type<
  ChipICND2152ExtendPropertyBase,
  ChipICND2152ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegLength: common.Int32_6, // #48
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #64
      ChipLibVersion: common.UInt8, // #66
      BlankingLevel: common.UInt8, // #68
      BlankingEnhance: common.Bool, // #80
      CrossBoardCouplingOptimization: common.Bool, // #92
      TheFirstLineDarkCompensation: common.UInt8, // #104
      InflectionPointVoltage: common.UInt8, // #116
      SlowSpeedOpen: common.UInt8, // #128
      CurrentGain: common.UInt8,
    }),
  ],
  'ChipICND2152ExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2152ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2152.decompiled.cs:47
 */
export const ChipICND2152ExtendProperty: t.Type<
  ChipICND2152ExtendProperty,
  ChipICND2152ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2152ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2152ExtendProperty') }),
  ],
  'ChipICND2152ExtendProperty',
);
export interface ChipICND2152ExtendPropertyBase extends ChipBaseExtendPropey {
  RegLength: number;
  RegValue: number[];
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  BlankingLevel?: number;
  BlankingEnhance?: boolean;
  CrossBoardCouplingOptimization?: boolean;
  TheFirstLineDarkCompensation?: number;
  InflectionPointVoltage?: number;
  SlowSpeedOpen?: number;
  CurrentGain?: number;
}
export type ChipICND2152ExtendPropertyBaseEncoded = ChipICND2152ExtendPropertyBase;
export interface ChipICND2152ExtendProperty extends ChipICND2152ExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2152ExtendProperty';
}
export type ChipICND2152ExtendPropertyEncoded = ChipICND2152ExtendProperty;
