import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16380SHExtendProperty,
  ChipSM16380SHExtendPropertyEncoded,
} from './ChipSM16380SHExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16380SHRGBVExtendPropertyBase: t.Type<
  ChipSM16380SHRGBVExtendPropertyBase,
  ChipSM16380SHRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RProp: ChipSM16380SHExtendProperty, // #2947
      GProp: ChipSM16380SHExtendProperty, // #2949
      BProp: ChipSM16380SHExtendProperty, // #2951
      VProp: ChipSM16380SHExtendProperty, // #2953
      SpecialRegisterAddr: common.UInt32, // #2955
      IsUseNewModule: common.Bool, // #2957
      ChipLibVersion: common.UInt8, // #2959
      ScanType: common.UInt8, // #2961
      RefNumPerVs: common.UInt8, // #2973
      FrequencyDivisionFactor: common.UInt8, // #2985
      RowScanGrayScale: common.UInt16, // #2997
      RowScanGrayScaleReg: common.UInt8, // #3009
      DynamicEnergyConservation: common.Bool, // #3011
      TakePhotosOptimization: common.Bool, // #3023
      RemoveBadPoints: common.Bool, // #3035
      StandbyMode: common.Bool, // #3047
      CurrentCheckLevel: common.UInt8, // #3059
      IsAdvancedMode: common.Bool, // #3071
      SpecialDataLen: common.Int32, // #3083
    }),
  ],
  'ChipSM16380SHRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380SHRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380SH.decompiled.cs:2937
 */
export const ChipSM16380SHRGBVExtendProperty: t.Type<
  ChipSM16380SHRGBVExtendProperty,
  ChipSM16380SHRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16380SHRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16380SHRGBVExtendProperty') }),
  ],
  'ChipSM16380SHRGBVExtendProperty',
);
export interface ChipSM16380SHRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RProp?: ChipSM16380SHExtendProperty;
  GProp?: ChipSM16380SHExtendProperty;
  BProp?: ChipSM16380SHExtendProperty;
  VProp?: ChipSM16380SHExtendProperty;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  FrequencyDivisionFactor?: number;
  RowScanGrayScale?: number;
  RowScanGrayScaleReg?: number;
  DynamicEnergyConservation?: boolean;
  TakePhotosOptimization?: boolean;
  RemoveBadPoints?: boolean;
  StandbyMode?: boolean;
  CurrentCheckLevel?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
}
export interface ChipSM16380SHRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RProp?: ChipSM16380SHExtendPropertyEncoded;
  GProp?: ChipSM16380SHExtendPropertyEncoded;
  BProp?: ChipSM16380SHExtendPropertyEncoded;
  VProp?: ChipSM16380SHExtendPropertyEncoded;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  FrequencyDivisionFactor?: number;
  RowScanGrayScale?: number;
  RowScanGrayScaleReg?: number;
  DynamicEnergyConservation?: boolean;
  TakePhotosOptimization?: boolean;
  RemoveBadPoints?: boolean;
  StandbyMode?: boolean;
  CurrentCheckLevel?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
}
export interface ChipSM16380SHRGBVExtendProperty extends ChipSM16380SHRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16380SHRGBVExtendProperty';
}
export interface ChipSM16380SHRGBVExtendPropertyEncoded extends ChipSM16380SHRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16380SHRGBVExtendProperty';
}
