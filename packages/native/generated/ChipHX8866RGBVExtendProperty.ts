import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8866ExtendProperty,
  ChipHX8866ExtendPropertyEncoded,
} from './ChipHX8866ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8866RGBVExtendPropertyBase: t.Type<
  ChipHX8866RGBVExtendPropertyBase,
  ChipHX8866RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_11,
    }),
    t.partial({
      RedProperty: ChipHX8866ExtendProperty, // #3481
      GreenProperty: ChipHX8866ExtendProperty, // #3483
      BlueProperty: ChipHX8866ExtendProperty, // #3485
      VRedProperty: ChipHX8866ExtendProperty, // #3487
      IsAdvancedMode: common.Bool, // #3512
      SubField: common.UInt8, // #3524
      GrayDepth: common.UInt8, // #3545
      IsUseNewModule: common.Bool, // #3569
      SpecialDataLen: common.Int32, // #3571
      SpecialRegisterAddr: common.UInt32, // #3573
      RemoveBadPoint: common.Bool, // #3575
      M: common.UInt8, // #3590
      N: common.UInt8, // #3611
      P: common.UInt8, // #3632
      FirstDataLen: common.Int32, // #3727
      FirstStartIndex: common.Int32, // #3729
      FirstRegisterAddr: common.Int32, // #3731
      ErrRedGain: common.Int32, // #3733
      ErrGreenGain: common.Int32, // #3745
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipHX8866RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8866RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8866.decompiled.cs:3476
 */
export const ChipHX8866RGBVExtendProperty: t.Type<
  ChipHX8866RGBVExtendProperty,
  ChipHX8866RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8866RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8866RGBVExtendProperty') }),
  ],
  'ChipHX8866RGBVExtendProperty',
);
export interface ChipHX8866RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8866ExtendProperty;
  GreenProperty?: ChipHX8866ExtendProperty;
  BlueProperty?: ChipHX8866ExtendProperty;
  VRedProperty?: ChipHX8866ExtendProperty;
  IsAdvancedMode?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RemoveBadPoint?: boolean;
  M?: number;
  N?: number;
  P?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipHX8866RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8866ExtendPropertyEncoded;
  GreenProperty?: ChipHX8866ExtendPropertyEncoded;
  BlueProperty?: ChipHX8866ExtendPropertyEncoded;
  VRedProperty?: ChipHX8866ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  RemoveBadPoint?: boolean;
  M?: number;
  N?: number;
  P?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipHX8866RGBVExtendProperty extends ChipHX8866RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8866RGBVExtendProperty';
}
export interface ChipHX8866RGBVExtendPropertyEncoded extends ChipHX8866RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8866RGBVExtendProperty';
}
