import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16609ExtendProperty,
  ChipSM16609ExtendPropertyEncoded,
} from './ChipSM16609ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16609RGBVExtendPropertyBase: t.Type<
  ChipSM16609RGBVExtendPropertyBase,
  ChipSM16609RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_42, // #3340
      REGREMOVEBADPOINTSLENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipSM16609ExtendProperty, // #3332
      GreenProperty: ChipSM16609ExtendProperty, // #3334
      BlueProperty: ChipSM16609ExtendProperty, // #3336
      VRedProperty: ChipSM16609ExtendProperty, // #3342
      SpecialRegisterAddr: common.UInt32, // #3348
      IsUseNewModule: common.Bool, // #3350
      ChipLibVersion: common.UInt8, // #3352
      ScanType: common.UInt8, // #3354
      RefNumPerVs: common.UInt8, // #3366
      GrayUniformity: common.UInt8, // #3378
      LineScanGamma: common.UInt8, // #3390
      StandbyEnergyConservation: common.Bool, // #3402
      WisdomEnergyConservation: common.Bool, // #3414
      TakePhotosOptimization: common.Bool, // #3426
      OpenCircuitCheckEnable: common.Bool, // #3438
      GclkFreqP1: common.UInt8, // #3450
      GclkFreqP2: common.UInt8, // #3462
      GclkFreqP3: common.UInt8, // #3474
      CurrentCheckLevel: common.UInt8, // #3486
      IsAdvancedMode: common.Bool, // #3498
      SpecialDataLen: common.Int32,
    }),
  ],
  'ChipSM16609RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16609RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16609.decompiled.cs:3331
 */
export const ChipSM16609RGBVExtendProperty: t.Type<
  ChipSM16609RGBVExtendProperty,
  ChipSM16609RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16609RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16609RGBVExtendProperty') }),
  ],
  'ChipSM16609RGBVExtendProperty',
);
export interface ChipSM16609RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSM16609ExtendProperty;
  GreenProperty?: ChipSM16609ExtendProperty;
  BlueProperty?: ChipSM16609ExtendProperty;
  VRedProperty?: ChipSM16609ExtendProperty;
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  GrayUniformity?: number;
  LineScanGamma?: number;
  StandbyEnergyConservation?: boolean;
  WisdomEnergyConservation?: boolean;
  TakePhotosOptimization?: boolean;
  OpenCircuitCheckEnable?: boolean;
  GclkFreqP1?: number;
  GclkFreqP2?: number;
  GclkFreqP3?: number;
  CurrentCheckLevel?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
}
export interface ChipSM16609RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSM16609ExtendPropertyEncoded;
  GreenProperty?: ChipSM16609ExtendPropertyEncoded;
  BlueProperty?: ChipSM16609ExtendPropertyEncoded;
  VRedProperty?: ChipSM16609ExtendPropertyEncoded;
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  RefNumPerVs?: number;
  GrayUniformity?: number;
  LineScanGamma?: number;
  StandbyEnergyConservation?: boolean;
  WisdomEnergyConservation?: boolean;
  TakePhotosOptimization?: boolean;
  OpenCircuitCheckEnable?: boolean;
  GclkFreqP1?: number;
  GclkFreqP2?: number;
  GclkFreqP3?: number;
  CurrentCheckLevel?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
}
export interface ChipSM16609RGBVExtendProperty extends ChipSM16609RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16609RGBVExtendProperty';
}
export interface ChipSM16609RGBVExtendPropertyEncoded extends ChipSM16609RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16609RGBVExtendProperty';
}
