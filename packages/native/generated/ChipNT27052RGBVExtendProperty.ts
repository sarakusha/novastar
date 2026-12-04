import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipNT27052ExtendProperty } from './ChipNT27052ExtendProperty'; // import
export const ChipNT27052RGBVExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_NT27052.decompiled.cs:3440
 */
export const ChipNT27052RGBVExtendProperty = t.intersection(
  [
    ChipNT27052RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipNT27052RGBVExtendProperty') }),
  ],
  'ChipNT27052RGBVExtendProperty',
);
export interface ChipNT27052RGBVExtendProperty extends t.TypeOf<
  typeof ChipNT27052RGBVExtendProperty
> {
  RedProperty?: ChipNT27052ExtendProperty;
  GreenProperty?: ChipNT27052ExtendProperty;
  BlueProperty?: ChipNT27052ExtendProperty;
  VRedProperty?: ChipNT27052ExtendProperty;
}
