import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8863ExtendProperty,
  ChipHX8863ExtendPropertyEncoded,
} from './ChipHX8863ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8863RGBVExtendPropertyBase: t.Type<
  ChipHX8863RGBVExtendPropertyBase,
  ChipHX8863RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8863.decompiled.cs:3493
 */
export const ChipHX8863RGBVExtendProperty: t.Type<
  ChipHX8863RGBVExtendProperty,
  ChipHX8863RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8863RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8863RGBVExtendProperty') }),
  ],
  'ChipHX8863RGBVExtendProperty',
);
export interface ChipHX8863RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8863ExtendProperty;
  GreenProperty?: ChipHX8863ExtendProperty;
  BlueProperty?: ChipHX8863ExtendProperty;
  VRedProperty?: ChipHX8863ExtendProperty;
  IsAdvancedMode?: boolean;
  IsAdvancedsMode?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  OpenDetection?: boolean;
  M?: number;
  N?: number;
  P?: number;
  IsNeedConfigureReg?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipHX8863RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8863ExtendPropertyEncoded;
  GreenProperty?: ChipHX8863ExtendPropertyEncoded;
  BlueProperty?: ChipHX8863ExtendPropertyEncoded;
  VRedProperty?: ChipHX8863ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsAdvancedsMode?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  OpenDetection?: boolean;
  M?: number;
  N?: number;
  P?: number;
  IsNeedConfigureReg?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipHX8863RGBVExtendProperty extends ChipHX8863RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8863RGBVExtendProperty';
}
export interface ChipHX8863RGBVExtendPropertyEncoded extends ChipHX8863RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8863RGBVExtendProperty';
}
