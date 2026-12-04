import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipDP3264ExtendProperty } from './ChipDP3264ExtendProperty'; // import
export const ChipDP3264RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_13, // #3594
      RefreshNum: common.Int32_32, // #3608
      MaxRefreshNum: common.Int32_64, // #3725
      GammaStepSize: common.UInt8_1, // #3727
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3264ExtendProperty, // #3570
      GreenProperty: ChipDP3264ExtendProperty, // #3572
      BlueProperty: ChipDP3264ExtendProperty, // #3574
      VRedProperty: ChipDP3264ExtendProperty, // #3576
      RefreshNumPerVs: common.UInt8, // #3610
      LineGclkNum: common.UInt8, // #3612
      R: common.UInt8, // #3626
      LowGrayDisplayEnhance: common.Bool, // #3640
      BlackScreenDynamicEnergySaving: common.UInt8, // #3654
      HighGrayDataIndependentRefresh: common.UInt8, // #3668
      EnableToRemoveBadPoints: common.Bool, // #3682
      IsAdvancedMode: common.Bool, // #3696
      IsGammaDllMode: common.Bool, // #3708
      IsUseNewModule: common.Bool, // #3721
      SpecialDataLen: common.Int32, // #3723
      SpecialRegisterAddr: common.UInt32, // #3741
      FourthDataLen: common.Int32, // #3755
      FourthStartIndex: common.Int32, // #3757
      FourthRegisterAddr: common.Int32, // #3759
      ErrRedGain: common.Int32, // #3832
      ErrGreenGain: common.Int32, // #3834
      ErrBlueGain: common.Int32, // #3836
      ErrVRedGain: common.Int32,
    }),
  ],
  'ChipDP3264RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3264RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3264.decompiled.cs:3563
 */
export const ChipDP3264RGBVExtendProperty = t.intersection(
  [
    ChipDP3264RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3264RGBVExtendProperty') }),
  ],
  'ChipDP3264RGBVExtendProperty',
);
export interface ChipDP3264RGBVExtendProperty extends t.TypeOf<
  typeof ChipDP3264RGBVExtendProperty
> {
  RedProperty?: ChipDP3264ExtendProperty;
  GreenProperty?: ChipDP3264ExtendProperty;
  BlueProperty?: ChipDP3264ExtendProperty;
  VRedProperty?: ChipDP3264ExtendProperty;
}
