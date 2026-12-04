import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3263ExtendProperty } from './ChipDP3263ExtendProperty'; // import
export const ChipDP3263RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_7, // #3366
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      RedProperty: ChipDP3263ExtendProperty, // #3314
      GreenProperty: ChipDP3263ExtendProperty, // #3316
      BlueProperty: ChipDP3263ExtendProperty, // #3318
      VRedProperty: ChipDP3263ExtendProperty, // #3320
      IsUseNewModule: common.Bool, // #3330
      ChipLibVersion: common.UInt8, // #3332
      BlackScreenEnergySaving: common.UInt8, // #3334
      GCLKMutiRateEn: common.Bool, // #3348
      DoubleAlongCoefficient: common.Bool, // #3378
      SpecialDataLen: common.Int32, // #3390
      SpecialRegisterAddr: common.UInt32, // #3392
      ErrRedGain: common.Int32, // #3475
      ErrGreenGain: common.Int32, // #3487
      ErrBlueGain: common.Int32, // #3499
      ErrVRedGain: common.Int32,
    }),
  ],
  'ChipDP3263RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3263RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3263.decompiled.cs:3309
 */
export const ChipDP3263RGBVExtendProperty = t.intersection(
  [
    ChipDP3263RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3263RGBVExtendProperty') }),
  ],
  'ChipDP3263RGBVExtendProperty',
);
export interface ChipDP3263RGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3263RGBVExtendProperty
> {
  RedProperty?: ChipDP3263ExtendProperty;
  GreenProperty?: ChipDP3263ExtendProperty;
  BlueProperty?: ChipDP3263ExtendProperty;
  VRedProperty?: ChipDP3263ExtendProperty;
}
