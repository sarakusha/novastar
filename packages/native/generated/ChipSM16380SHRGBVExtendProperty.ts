import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSM16380SHExtendProperty } from './ChipSM16380SHExtendProperty'; // import
export const ChipSM16380SHRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RProp: ChipSM16380SHExtendProperty, // #2980
      GProp: ChipSM16380SHExtendProperty, // #2982
      BProp: ChipSM16380SHExtendProperty, // #2984
      VProp: ChipSM16380SHExtendProperty, // #2986
      SpecialRegisterAddr: common.UInt32, // #2988
      IsUseNewModule: common.Bool, // #2990
      ChipLibVersion: common.UInt8, // #2992
      ScanType: common.UInt8, // #2994
      RefNumPerVs: common.UInt8, // #3006
      FrequencyDivisionFactor: common.UInt8, // #3018
      RowScanGrayScale: common.UInt16, // #3030
      RowScanGrayScaleReg: common.UInt8, // #3042
      DynamicEnergyConservation: common.Bool, // #3044
      TakePhotosOptimization: common.Bool, // #3056
      RemoveBadPoints: common.Bool, // #3068
      StandbyMode: common.Bool, // #3080
      CurrentCheckLevel: common.UInt8, // #3092
      IsAdvancedMode: common.Bool, // #3104
      SpecialDataLen: common.Int32, // #3116
    }),
  ],
  'ChipSM16380SHRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380SHRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380SH.decompiled.cs:2968
 */
export const ChipSM16380SHRGBVExtendProperty = t.intersection(
  [
    ChipSM16380SHRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16380SHRGBVExtendProperty') }),
  ],
  'ChipSM16380SHRGBVExtendProperty',
);
export interface ChipSM16380SHRGBVExtendProperty extends t.TypeOf<
  typeof ChipSM16380SHRGBVExtendProperty
> {
  RProp?: ChipSM16380SHExtendProperty;
  GProp?: ChipSM16380SHExtendProperty;
  BProp?: ChipSM16380SHExtendProperty;
  VProp?: ChipSM16380SHExtendProperty;
}
