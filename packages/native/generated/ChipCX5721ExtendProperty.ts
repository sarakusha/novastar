import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipCX5721ExtendPropertyBase: t.Type<
  ChipCX5721ExtendPropertyBase,
  ChipCX5721ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_5, // #44
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      BrightBlockCouplingLevel: common.UInt8, // #48
      BrightBlockCouplingEn: common.Bool, // #60
      CompensationMode: common.UInt8, // #72
      CompensationLevel: common.UInt8, // #84
      ShadowEliminationLevel: common.UInt8, // #96
      ExtinctionEnhancementEn: common.Bool, // #108
      DarkBlockCouplingLevel: common.UInt8, // #120
      DarkBlockCouplingEn: common.Bool, // #132
      BestEnergySaving: common.Bool, // #144
      BlackScreenEnergySaving: common.Bool, // #156
      DynamicEnergySaving: common.Bool, // #168
      LevelOfPreDecoupling: common.UInt8, // #180
      CurrentGain: common.UInt8, // #192
      IntensityOfDecoupling: common.UInt8, // #204
      LowAshHighBrushLevel: common.UInt8,
    }),
  ],
  'ChipCX5721ExtendPropertyBase',
);
/**
 * Codec for {@link ChipCX5721ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCX5721.decompiled.cs:43
 */
export const ChipCX5721ExtendProperty: t.Type<
  ChipCX5721ExtendProperty,
  ChipCX5721ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCX5721ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCX5721ExtendProperty') }),
  ],
  'ChipCX5721ExtendProperty',
);
export interface ChipCX5721ExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RegisterArray: number[];
  BrightBlockCouplingLevel?: number;
  BrightBlockCouplingEn?: boolean;
  CompensationMode?: number;
  CompensationLevel?: number;
  ShadowEliminationLevel?: number;
  ExtinctionEnhancementEn?: boolean;
  DarkBlockCouplingLevel?: number;
  DarkBlockCouplingEn?: boolean;
  BestEnergySaving?: boolean;
  BlackScreenEnergySaving?: boolean;
  DynamicEnergySaving?: boolean;
  LevelOfPreDecoupling?: number;
  CurrentGain?: number;
  IntensityOfDecoupling?: number;
  LowAshHighBrushLevel?: number;
}
export type ChipCX5721ExtendPropertyBaseEncoded = ChipCX5721ExtendPropertyBase;
export interface ChipCX5721ExtendProperty extends ChipCX5721ExtendPropertyBase {
  '@_xsi:type'?: 'ChipCX5721ExtendProperty';
}
export type ChipCX5721ExtendPropertyEncoded = ChipCX5721ExtendProperty;
