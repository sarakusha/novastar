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
      RedProperty: ChipHX8863ExtendProperty, // #3509
      GreenProperty: ChipHX8863ExtendProperty, // #3511
      BlueProperty: ChipHX8863ExtendProperty, // #3513
      VRedProperty: ChipHX8863ExtendProperty, // #3515
      IsAdvancedMode: common.Bool, // #3540
      IsAdvancedsMode: common.Bool, // #3552
      SubField: common.UInt8, // #3564
      GrayDepth: common.UInt8, // #3585
      IsUseNewModule: common.Bool, // #3609
      SpecialDataLen: common.Int32, // #3611
      SpecialRegisterAddr: common.UInt32, // #3613
      OpenDetection: common.Bool, // #3615
      M: common.UInt8, // #3630
      N: common.UInt8, // #3651
      P: common.UInt8, // #3672
      IsNeedConfigureReg: common.Bool, // #3686
      FirstDataLen: common.Int32, // #3769
      FirstStartIndex: common.Int32, // #3771
      FirstRegisterAddr: common.Int32, // #3773
      ErrRedGain: common.Int32, // #3775
      ErrGreenGain: common.Int32, // #3787
      ErrBlueGain: common.Int32, // #3799
      PointDetectParameter,
    }),
  ],
  'ChipHX8863RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8863RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8863.decompiled.cs:3504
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
