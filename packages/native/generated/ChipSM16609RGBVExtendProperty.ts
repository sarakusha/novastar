import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSM16609ExtendProperty } from './ChipSM16609ExtendProperty'; // import
export const ChipSM16609RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_42, // #3329
      REGREMOVEBADPOINTSLENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipSM16609ExtendProperty, // #3321
      GreenProperty: ChipSM16609ExtendProperty, // #3323
      BlueProperty: ChipSM16609ExtendProperty, // #3325
      VRedProperty: ChipSM16609ExtendProperty, // #3331
      SpecialRegisterAddr: common.UInt32, // #3337
      IsUseNewModule: common.Bool, // #3339
      ChipLibVersion: common.UInt8, // #3341
      ScanType: common.UInt8, // #3343
      RefNumPerVs: common.UInt8, // #3355
      GrayUniformity: common.UInt8, // #3367
      LineScanGamma: common.UInt8, // #3379
      StandbyEnergyConservation: common.Bool, // #3391
      WisdomEnergyConservation: common.Bool, // #3403
      TakePhotosOptimization: common.Bool, // #3415
      OpenCircuitCheckEnable: common.Bool, // #3427
      GclkFreqP1: common.UInt8, // #3439
      GclkFreqP2: common.UInt8, // #3451
      GclkFreqP3: common.UInt8, // #3463
      CurrentCheckLevel: common.UInt8, // #3475
      IsAdvancedMode: common.Bool, // #3487
      SpecialDataLen: common.Int32,
    }),
  ],
  'ChipSM16609RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16609RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16609.decompiled.cs:3318
 */
export const ChipSM16609RGBVExtendProperty = t.intersection(
  [
    ChipSM16609RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16609RGBVExtendProperty') }),
  ],
  'ChipSM16609RGBVExtendProperty',
);
export interface ChipSM16609RGBVExtendProperty extends t.TypeOf<
  typeof ChipSM16609RGBVExtendProperty
> {
  RedProperty?: ChipSM16609ExtendProperty;
  GreenProperty?: ChipSM16609ExtendProperty;
  BlueProperty?: ChipSM16609ExtendProperty;
  VRedProperty?: ChipSM16609ExtendProperty;
}
