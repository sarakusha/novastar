import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipNT27052ExtendProperty,
  ChipNT27052ExtendPropertyEncoded,
} from './ChipNT27052ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipNT27052RGBVExtendPropertyBase: t.Type<
  ChipNT27052RGBVExtendPropertyBase,
  ChipNT27052RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_34, // #3451
      REGREMOVEBADPOINTSLENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipNT27052ExtendProperty, // #3443
      GreenProperty: ChipNT27052ExtendProperty, // #3445
      BlueProperty: ChipNT27052ExtendProperty, // #3447
      VRedProperty: ChipNT27052ExtendProperty, // #3453
      SpecialRegisterAddr: common.UInt32, // #3459
      IsUseNewModule: common.Bool, // #3461
      ChipLibVersion: common.UInt8, // #3463
      ScanType: common.UInt8, // #3465
      Subfiled: common.UInt8, // #3477
      Pll_N: common.UInt8, // #3489
      Pll_P: common.UInt8, // #3501
      Pll_M: common.UInt8, // #3522
      GrayScale: common.UInt8, // #3534
      IsAdvancedMode: common.Bool, // #3546
      DisplayTime: common.UInt8, // #3558
      GCLK_ADD: common.UInt16, // #3570
      SUB_ADD: common.UInt16, // #3582
      SpecialDataLen: common.Int32,
    }),
  ],
  'ChipNT27052RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27052RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_NT27052.decompiled.cs:3442
 */
export const ChipNT27052RGBVExtendProperty: t.Type<
  ChipNT27052RGBVExtendProperty,
  ChipNT27052RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipNT27052RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27052RGBVExtendProperty') }),
  ],
  'ChipNT27052RGBVExtendProperty',
);
export interface ChipNT27052RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipNT27052ExtendProperty;
  GreenProperty?: ChipNT27052ExtendProperty;
  BlueProperty?: ChipNT27052ExtendProperty;
  VRedProperty?: ChipNT27052ExtendProperty;
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  Subfiled?: number;
  Pll_N?: number;
  Pll_P?: number;
  Pll_M?: number;
  GrayScale?: number;
  IsAdvancedMode?: boolean;
  DisplayTime?: number;
  GCLK_ADD?: number;
  SUB_ADD?: number;
  SpecialDataLen?: number;
}
export interface ChipNT27052RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipNT27052ExtendPropertyEncoded;
  GreenProperty?: ChipNT27052ExtendPropertyEncoded;
  BlueProperty?: ChipNT27052ExtendPropertyEncoded;
  VRedProperty?: ChipNT27052ExtendPropertyEncoded;
  REGLENGTH: number;
  REGREMOVEBADPOINTSLENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  Subfiled?: number;
  Pll_N?: number;
  Pll_P?: number;
  Pll_M?: number;
  GrayScale?: number;
  IsAdvancedMode?: boolean;
  DisplayTime?: number;
  GCLK_ADD?: number;
  SUB_ADD?: number;
  SpecialDataLen?: number;
}
export interface ChipNT27052RGBVExtendProperty extends ChipNT27052RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27052RGBVExtendProperty';
}
export interface ChipNT27052RGBVExtendPropertyEncoded extends ChipNT27052RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipNT27052RGBVExtendProperty';
}
