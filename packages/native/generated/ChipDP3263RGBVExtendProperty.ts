import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3263ExtendProperty,
  ChipDP3263ExtendPropertyEncoded,
} from './ChipDP3263ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3263RGBVExtendPropertyBase: t.Type<
  ChipDP3263RGBVExtendPropertyBase,
  ChipDP3263RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3263.decompiled.cs:3311
 */
export const ChipDP3263RGBVExtendProperty: t.Type<
  ChipDP3263RGBVExtendProperty,
  ChipDP3263RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3263RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3263RGBVExtendProperty') }),
  ],
  'ChipDP3263RGBVExtendProperty',
);
export interface ChipDP3263RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipDP3263ExtendProperty;
  GreenProperty?: ChipDP3263ExtendProperty;
  BlueProperty?: ChipDP3263ExtendProperty;
  VRedProperty?: ChipDP3263ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  BlackScreenEnergySaving?: number;
  GCLKMutiRateEn?: boolean;
  DoubleAlongCoefficient?: boolean;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3263RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipDP3263ExtendPropertyEncoded;
  GreenProperty?: ChipDP3263ExtendPropertyEncoded;
  BlueProperty?: ChipDP3263ExtendPropertyEncoded;
  VRedProperty?: ChipDP3263ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  BlackScreenEnergySaving?: number;
  GCLKMutiRateEn?: boolean;
  DoubleAlongCoefficient?: boolean;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3263RGBVExtendProperty extends ChipDP3263RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3263RGBVExtendProperty';
}
export interface ChipDP3263RGBVExtendPropertyEncoded extends ChipDP3263RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3263RGBVExtendProperty';
}
