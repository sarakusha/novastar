import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMBI5261ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENTH: common.Int32_7, // #2764
      RegValue: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #2768
      ChipLibVersion: common.UInt8, // #2770
      LowGrayCrossGrainElimination: common.Bool, // #2772
      CurrentGain: common.UInt8, // #2784
      LowGrayAdvanceCompensationTwo: common.UInt8, // #2796
      LowGrayCompensation: common.UInt8, // #2808
      DataReset: common.Bool, // #2820
      DarkBlockCompensationOne: common.UInt8, // #2832
      DarkBlockCompensationTwo: common.UInt8, // #2844
      DarkBlockCompensationThree: common.UInt8, // #2856
      TheFirstScanDarkCompensation: common.UInt8, // #2868
      LowGrayAdvanceCompensationOne: common.UInt8, // #2880
      LowGrayAdvanceCompensationThree: common.UInt8, // #2892
      DynamicPlusAutoSavePower: common.Bool, // #2904
      DynamicAutoSavePower: common.Bool, // #2916
      OpenCircuitCheckVoltageLevel: common.UInt8, // #2928
      GhostShadowReomveLevel: common.UInt8,
    }),
  ],
  'ChipMBI5261ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5261ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5261.decompiled.cs:2761
 */
export const ChipMBI5261ExtendProperty = t.intersection(
  [
    ChipMBI5261ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5261ExtendProperty') }),
  ],
  'ChipMBI5261ExtendProperty',
);
export interface ChipMBI5261ExtendProperty extends t.TypeOf<typeof ChipMBI5261ExtendProperty> {}
