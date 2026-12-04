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
      RProp: ChipSM16169SHExtendProperty, // #2752
      GProp: ChipSM16169SHExtendProperty, // #2754
      BProp: ChipSM16169SHExtendProperty, // #2756
      VProp: ChipSM16169SHExtendProperty, // #2758
      SpecialRegisterAddr: common.UInt32, // #2772
      IsUseNewModule: common.Bool, // #2774
      ChipLibVersion: common.UInt8, // #2776
      ScanType: common.UInt8, // #2778
      RefNumPerVs: common.UInt8, // #2790
      FrequencyDivisionFactor: common.UInt8, // #2802
      RowScanGrayScale: common.UInt16, // #2814
      RowScanGrayScaleReg: common.UInt8, // #2826
      DynamicEnergyConservation: common.Bool, // #2828
      TakePhotosOptimization: common.Bool, // #2840
      RemoveBadPoints: common.Bool, // #2852
      StandbyMode: common.Bool, // #2864
      CurrentCheckLevel: common.UInt8, // #2876
      IsAdvancedMode: common.Bool, // #2888
      SpecialDataLen: common.Int32, // #2900
    }),
  ],
  'ChipSM16169SHRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16169SHRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16169SH.decompiled.cs:2749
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
