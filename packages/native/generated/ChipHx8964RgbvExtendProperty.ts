import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8964ExtendProperty,
  ChipHX8964ExtendPropertyEncoded,
} from './ChipHX8964ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHx8964RgbvExtendPropertyBase: t.Type<
  ChipHx8964RgbvExtendPropertyBase,
  ChipHx8964RgbvExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_13,
    }),
    t.partial({
      RedProperty: ChipHX8964ExtendProperty, // #3490
      GreenProperty: ChipHX8964ExtendProperty, // #3492
      BlueProperty: ChipHX8964ExtendProperty, // #3494
      VRedProperty: ChipHX8964ExtendProperty, // #3496
      IsAdvancedMode: common.Bool, // #3515
      SubField: common.UInt8, // #3527
      GrayDepth: common.UInt8, // #3548
      IsUseNewModule: common.Bool, // #3572
      SpecialDataLen: common.Int32, // #3574
      SpecialRegisterAddr: common.UInt32, // #3576
      RemoveBadPoint: common.Bool, // #3578
      M: common.UInt8, // #3592
      N: common.UInt8, // #3613
      P: common.UInt8, // #3634
      StaticPower: common.Bool, // #3648
      MoverPower: common.Bool, // #3662
      FirstDataLen: common.Int32, // #3748
      FirstStartIndex: common.Int32, // #3750
      FirstRegisterAddr: common.Int32, // #3752
      ErrRedGain: common.Int32, // #3754
      ErrGreenGain: common.Int32, // #3766
      ErrBlueGain: common.Int32,
    }),
  ],
  'ChipHx8964RgbvExtendPropertyBase',
);
/**
 * Codec for {@link ChipHx8964RgbvExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8964.decompiled.cs:3481
 */
export const ChipHx8964RgbvExtendProperty: t.Type<
  ChipHx8964RgbvExtendProperty,
  ChipHx8964RgbvExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHx8964RgbvExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHx8964RgbvExtendProperty') }),
  ],
  'ChipHx8964RgbvExtendProperty',
);
export interface ChipHx8964RgbvExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8964ExtendProperty;
  GreenProperty?: ChipHX8964ExtendProperty;
  BlueProperty?: ChipHX8964ExtendProperty;
  VRedProperty?: ChipHX8964ExtendProperty;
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
  StaticPower?: boolean;
  MoverPower?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipHx8964RgbvExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8964ExtendPropertyEncoded;
  GreenProperty?: ChipHX8964ExtendPropertyEncoded;
  BlueProperty?: ChipHX8964ExtendPropertyEncoded;
  VRedProperty?: ChipHX8964ExtendPropertyEncoded;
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
  StaticPower?: boolean;
  MoverPower?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
}
export interface ChipHx8964RgbvExtendProperty extends ChipHx8964RgbvExtendPropertyBase {
  '@_xsi:type'?: 'ChipHx8964RgbvExtendProperty';
}
export interface ChipHx8964RgbvExtendPropertyEncoded extends ChipHx8964RgbvExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHx8964RgbvExtendProperty';
}
