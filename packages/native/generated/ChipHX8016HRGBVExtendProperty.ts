import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipHX8016HExtendProperty,
  ChipHX8016HExtendPropertyEncoded,
} from './ChipHX8016HExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipHX8016HRGBVExtendPropertyBase: t.Type<
  ChipHX8016HRGBVExtendPropertyBase,
  ChipHX8016HRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipHX8016HExtendProperty, // #3280
      GreenProperty: ChipHX8016HExtendProperty, // #3282
      BlueProperty: ChipHX8016HExtendProperty, // #3284
      VRedProperty: ChipHX8016HExtendProperty, // #3286
      IsAdvancedMode: common.Bool, // #3305
      WaitTimes: common.UInt8, // #3317
      IsAdvancedsMode: common.Bool, // #3329
      Reg0x01_4_0: common.Int32, // #3343
      RefNumPerVsToReg_0x0B: common.Int32, // #3345
      SubField: common.UInt8, // #3359
      GrayDepth: common.UInt8, // #3380
      IsUseNewModule: common.Bool, // #3404
      SpecialDataLen: common.Int32, // #3406
      SpecialRegisterAddr: common.UInt32, // #3408
      OpenDetection: common.Bool, // #3410
      IsOpenSmallCurrentMode: common.Bool, // #3425
      BlackScreenAutomaticShutdownMode: common.Bool, // #3439
      M: common.UInt8, // #3453
      N: common.UInt8, // #3474
      P: common.UInt8, // #3495
      IsNeedConfigureReg: common.Bool, // #3509
      FirstDataLen: common.Int32, // #3582
      FirstStartIndex: common.Int32, // #3584
      FirstRegisterAddr: common.Int32, // #3586
      ErrRedGain: common.Int32, // #3588
      ErrGreenGain: common.Int32, // #3600
      ErrBlueGain: common.Int32, // #3612
      PointDetectParameter,
    }),
  ],
  'ChipHX8016HRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipHX8016HRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipHX8016H.decompiled.cs:3271
 */
export const ChipHX8016HRGBVExtendProperty: t.Type<
  ChipHX8016HRGBVExtendProperty,
  ChipHX8016HRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipHX8016HRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipHX8016HRGBVExtendProperty') }),
  ],
  'ChipHX8016HRGBVExtendProperty',
);
export interface ChipHX8016HRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipHX8016HExtendProperty;
  GreenProperty?: ChipHX8016HExtendProperty;
  BlueProperty?: ChipHX8016HExtendProperty;
  VRedProperty?: ChipHX8016HExtendProperty;
  IsAdvancedMode?: boolean;
  WaitTimes?: number;
  IsAdvancedsMode?: boolean;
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
export interface ChipHX8016HRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipHX8016HExtendPropertyEncoded;
  GreenProperty?: ChipHX8016HExtendPropertyEncoded;
  BlueProperty?: ChipHX8016HExtendPropertyEncoded;
  VRedProperty?: ChipHX8016HExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  WaitTimes?: number;
  IsAdvancedsMode?: boolean;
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
export interface ChipHX8016HRGBVExtendProperty extends ChipHX8016HRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipHX8016HRGBVExtendProperty';
}
export interface ChipHX8016HRGBVExtendPropertyEncoded extends ChipHX8016HRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipHX8016HRGBVExtendProperty';
}
