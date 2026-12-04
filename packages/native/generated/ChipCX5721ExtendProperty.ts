import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipCX5721ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCX5721.decompiled.cs:41
 */
export const ChipCX5721ExtendProperty = t.intersection(
  [
    ChipCX5721ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCX5721ExtendProperty') }),
  ],
  'ChipCX5721ExtendProperty',
);
export interface ChipCX5721ExtendProperty extends t.TypeOf<typeof ChipCX5721ExtendProperty> {}
