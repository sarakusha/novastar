import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMY9366ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RIsClearGhost: common.Bool_true, // #63107
      GIsClearGhost: common.Bool_true, // #63120
      BIsClearGhost: common.Bool_true, // #63133
      VRIsClearGhost: common.Bool_true,
    }),
    t.partial({
      RFirstScancompensation: common.UInt8, // #62899
      GFirstScancompensation: common.UInt8, // #62912
      BFirstScancompensation: common.UInt8, // #62925
      VRFirstScancompensation: common.UInt8, // #62938
      RSmallAdjust: common.UInt8, // #62951
      GSmallAdjust: common.UInt8, // #62964
      BSmallAdjust: common.UInt8, // #62977
      VRSmallAdjust: common.UInt8, // #62990
      RCurrentCompensation: common.Bool, // #63003
      GCurrentCompensation: common.Bool, // #63016
      BCurrentCompensation: common.Bool, // #63029
      VRCurrentCompensation: common.Bool, // #63042
      RLowGrayValue: common.UInt8, // #63055
      GLowGrayValue: common.UInt8, // #63068
      BLowGrayValue: common.UInt8, // #63081
      VRLowGrayValue: common.UInt8,
    }),
  ],
  'ChipMY9366ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9366ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:62857
 */
export const ChipMY9366ExtendProperty = t.intersection(
  [
    ChipMY9366ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9366ExtendProperty') }),
  ],
  'ChipMY9366ExtendProperty',
);
export interface ChipMY9366ExtendProperty extends t.TypeOf<typeof ChipMY9366ExtendProperty> {}
