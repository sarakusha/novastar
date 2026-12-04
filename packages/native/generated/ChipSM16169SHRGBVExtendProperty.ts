import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16169SHExtendProperty,
  ChipSM16169SHExtendPropertyEncoded,
} from './ChipSM16169SHExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16169SHRGBVExtendPropertyBase: t.Type<
  ChipSM16169SHRGBVExtendPropertyBase,
  ChipSM16169SHRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RProp: ChipSM16169SHExtendProperty, // #2761
      GProp: ChipSM16169SHExtendProperty, // #2763
      BProp: ChipSM16169SHExtendProperty, // #2765
      VProp: ChipSM16169SHExtendProperty, // #2767
      SpecialRegisterAddr: common.UInt32, // #2779
      IsUseNewModule: common.Bool, // #2781
      ChipLibVersion: common.UInt8, // #2783
      ScanType: common.UInt8, // #2785
      RefNumPerVs: common.UInt8, // #2797
      FrequencyDivisionFactor: common.UInt8, // #2809
      RowScanGrayScale: common.UInt16, // #2821
      RowScanGrayScaleReg: common.UInt8, // #2833
      DynamicEnergyConservation: common.Bool, // #2835
      TakePhotosOptimization: common.Bool, // #2847
      RemoveBadPoints: common.Bool, // #2859
      StandbyMode: common.Bool, // #2871
      CurrentCheckLevel: common.UInt8, // #2883
      IsAdvancedMode: common.Bool, // #2895
      SpecialDataLen: common.Int32, // #2907
    }),
  ],
  'ChipSM16169SHRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16169SHRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16169SH.decompiled.cs:2760
 */
export const ChipSM16169SHRGBVExtendProperty: t.Type<
  ChipSM16169SHRGBVExtendProperty,
  ChipSM16169SHRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16169SHRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16169SHRGBVExtendProperty') }),
  ],
  'ChipSM16169SHRGBVExtendProperty',
);
export interface ChipSM16169SHRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RProp?: ChipSM16169SHExtendProperty;
  GProp?: ChipSM16169SHExtendProperty;
  BProp?: ChipSM16169SHExtendProperty;
  VProp?: ChipSM16169SHExtendProperty;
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
export interface ChipSM16169SHRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RProp?: ChipSM16169SHExtendPropertyEncoded;
  GProp?: ChipSM16169SHExtendPropertyEncoded;
  BProp?: ChipSM16169SHExtendPropertyEncoded;
  VProp?: ChipSM16169SHExtendPropertyEncoded;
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
export interface ChipSM16169SHRGBVExtendProperty extends ChipSM16169SHRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16169SHRGBVExtendProperty';
}
export interface ChipSM16169SHRGBVExtendPropertyEncoded extends ChipSM16169SHRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16169SHRGBVExtendProperty';
}
