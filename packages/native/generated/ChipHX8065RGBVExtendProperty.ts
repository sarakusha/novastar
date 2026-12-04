import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8065ExtendProperty,
  ChipHX8065ExtendPropertyEncoded,
} from './ChipHX8065ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8065RGBVExtendPropertyBase: t.Type<
  ChipHX8065RGBVExtendPropertyBase,
  ChipHX8065RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipHX8065ExtendProperty, // #3341
      GreenProperty: ChipHX8065ExtendProperty, // #3343
      BlueProperty: ChipHX8065ExtendProperty, // #3345
      VRedProperty: ChipHX8065ExtendProperty, // #3347
      IsAdvancedMode: common.Bool, // #3366
      WaitTimes: common.UInt8, // #3378
      Reg_LowGrayHighBrushLevel: common.UInt8, // #3390
      Reg0x01_4_0: common.Int32, // #3406
      RefNumPerVsToReg_0x0B: common.Int32, // #3408
      SubField: common.UInt8, // #3422
      GrayDepth: common.UInt8, // #3447
      IsUseNewModule: common.Bool, // #3483
      SpecialDataLen: common.Int32, // #3485
      SpecialRegisterAddr: common.UInt32, // #3487
      OpenDetection: common.Bool, // #3489
      IsOpenSmallCurrentMode: common.Bool, // #3504
      BlackScreenAutomaticShutdownMode: common.Bool, // #3518
      M: common.UInt8, // #3532
      N: common.UInt8, // #3553
      P: common.UInt8, // #3574
      IsNeedConfigureReg: common.Bool, // #3588
      FirstDataLen: common.Int32, // #3651
      FirstStartIndex: common.Int32, // #3653
      FirstRegisterAddr: common.Int32, // #3655
      ErrRedGain: common.Int32, // #3657
      ErrGreenGain: common.Int32, // #3669
      ErrBlueGain: common.Int32, // #3681
      PointDetectParameter,
    }),
  ],
  'ChipHX8065RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8065RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8065.decompiled.cs:3334
 */
export const ChipHX8065RGBVExtendProperty: t.Type<
  ChipHX8065RGBVExtendProperty,
  ChipHX8065RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8065RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8065RGBVExtendProperty') }),
  ],
  'ChipHX8065RGBVExtendProperty',
);
export interface ChipHX8065RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8065ExtendProperty;
  GreenProperty?: ChipHX8065ExtendProperty;
  BlueProperty?: ChipHX8065ExtendProperty;
  VRedProperty?: ChipHX8065ExtendProperty;
  IsAdvancedMode?: boolean;
  WaitTimes?: number;
  Reg_LowGrayHighBrushLevel?: number;
  Reg0x01_4_0?: number;
  RefNumPerVsToReg_0x0B?: number;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  OpenDetection?: boolean;
  IsOpenSmallCurrentMode?: boolean;
  BlackScreenAutomaticShutdownMode?: boolean;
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
export interface ChipHX8065RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8065ExtendPropertyEncoded;
  GreenProperty?: ChipHX8065ExtendPropertyEncoded;
  BlueProperty?: ChipHX8065ExtendPropertyEncoded;
  VRedProperty?: ChipHX8065ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  WaitTimes?: number;
  Reg_LowGrayHighBrushLevel?: number;
  Reg0x01_4_0?: number;
  RefNumPerVsToReg_0x0B?: number;
  SubField?: number;
  GrayDepth?: number;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  OpenDetection?: boolean;
  IsOpenSmallCurrentMode?: boolean;
  BlackScreenAutomaticShutdownMode?: boolean;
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
export interface ChipHX8065RGBVExtendProperty extends ChipHX8065RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8065RGBVExtendProperty';
}
export interface ChipHX8065RGBVExtendPropertyEncoded extends ChipHX8065RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8065RGBVExtendProperty';
}
