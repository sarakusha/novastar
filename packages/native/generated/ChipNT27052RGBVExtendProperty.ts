import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipNT27052ExtendProperty,
  ChipNT27052ExtendPropertyEncoded,
} from './ChipNT27052ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipNT27052RGBVExtendPropertyBase: t.Type<
  ChipNT27052RGBVExtendPropertyBase,
  ChipNT27052RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REGLENGTH: common.Int32_34, // #3534
      REGREMOVEBADPOINTSLENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipNT27052ExtendProperty, // #3526
      GreenProperty: ChipNT27052ExtendProperty, // #3528
      BlueProperty: ChipNT27052ExtendProperty, // #3530
      VRedProperty: ChipNT27052ExtendProperty, // #3536
      SpecialRegisterAddr: common.UInt32, // #3542
      IsUseNewModule: common.Bool, // #3544
      ChipLibVersion: common.UInt8, // #3546
      ScanType: common.UInt8, // #3548
      Subfiled: common.UInt8, // #3560
      Pll_N: common.UInt8, // #3572
      Pll_P: common.UInt8, // #3584
      Pll_M: common.UInt8, // #3605
      GrayScale: common.UInt8, // #3617
      IsAdvancedMode: common.Bool, // #3629
      DisplayTime: common.UInt8, // #3641
      GCLK_ADD: common.UInt16, // #3653
      SUB_ADD: common.UInt16, // #3665
      SpecialDataLen: common.Int32, // #3677
      PointDetectParameter,
    }),
  ],
  'ChipNT27052RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipNT27052RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.Chip_NT27052.decompiled.cs:3525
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
  PointDetectParameter?: PointDetectParameter;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipNT27052RGBVExtendProperty extends ChipNT27052RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipNT27052RGBVExtendProperty';
}
export interface ChipNT27052RGBVExtendPropertyEncoded extends ChipNT27052RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipNT27052RGBVExtendProperty';
}
