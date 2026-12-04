import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipHX8863ExtendProperty } from './ChipHX8863ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipHX8863RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_11,
    }),
    t.partial({
      RedProperty: ChipHX8863ExtendProperty, // #3498
      GreenProperty: ChipHX8863ExtendProperty, // #3500
      BlueProperty: ChipHX8863ExtendProperty, // #3502
      VRedProperty: ChipHX8863ExtendProperty, // #3504
      IsAdvancedMode: common.Bool, // #3529
      IsAdvancedsMode: common.Bool, // #3541
      SubField: common.UInt8, // #3553
      GrayDepth: common.UInt8, // #3574
      IsUseNewModule: common.Bool, // #3598
      SpecialDataLen: common.Int32, // #3600
      SpecialRegisterAddr: common.UInt32, // #3602
      OpenDetection: common.Bool, // #3604
      M: common.UInt8, // #3619
      N: common.UInt8, // #3640
      P: common.UInt8, // #3661
      IsNeedConfigureReg: common.Bool, // #3675
      FirstDataLen: common.Int32, // #3758
      FirstStartIndex: common.Int32, // #3760
      FirstRegisterAddr: common.Int32, // #3762
      ErrRedGain: common.Int32, // #3764
      ErrGreenGain: common.Int32, // #3776
      ErrBlueGain: common.Int32, // #3788
      PointDetectParameter,
    }),
  ],
  'ChipHX8863RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8863RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8863.decompiled.cs:3491
 */
export const ChipHX8863RGBVExtendProperty = t.intersection(
  [
    ChipHX8863RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8863RGBVExtendProperty') }),
  ],
  'ChipHX8863RGBVExtendProperty',
);
export interface ChipHX8863RGBVExtendProperty extends t.TypeOf<
  typeof ChipHX8863RGBVExtendProperty
> {
  RedProperty?: ChipHX8863ExtendProperty;
  GreenProperty?: ChipHX8863ExtendProperty;
  BlueProperty?: ChipHX8863ExtendProperty;
  VRedProperty?: ChipHX8863ExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
