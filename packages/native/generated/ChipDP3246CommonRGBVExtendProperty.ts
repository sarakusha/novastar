import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3246CommonExtendProperty,
  ChipDP3246CommonExtendPropertyEncoded,
} from './ChipDP3246CommonExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3246CommonRGBVExtendPropertyBase: t.Type<
  ChipDP3246CommonRGBVExtendPropertyBase,
  ChipDP3246CommonRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipDP3246CommonExtendProperty, // #4311
      GreenProperty: ChipDP3246CommonExtendProperty, // #4313
      BlueProperty: ChipDP3246CommonExtendProperty, // #4315
      VRedProperty: ChipDP3246CommonExtendProperty, // #4317
      ClkDataTransMode: common.UInt8, // #4321
      BlackScreenEnergySaving: common.Bool, // #4335
      EnableToRemoveBadPoints: common.Bool, // #4349
      IsAdvancedMode: common.Bool, // #4363
      IsUseNewModule: common.Bool, // #4375
      ChipLibVersion: common.UInt8, // #4377
      FirstDataLen: common.Int32, // #4379
      FirstStartIndex: common.Int32, // #4381
      FirstRegisterAddr: common.Int32, // #4383
      SecondDataLen: common.Int32, // #4385
      SecondStartIndex: common.Int32, // #4387
      SecondRegisterAddr: common.Int32, // #4389
      ThirdDataLen: common.Int32, // #4391
      ThirdDataStartIndex: common.Int32, // #4393
      ThirdRegisterAddr: common.Int32, // #4395
      FourthDataLen: common.Int32, // #4397
      FourthStartIndex: common.Int32, // #4399
      FourthRegisterAddr: common.Int32, // #4401
      ErrRedGain: common.Int32, // #4474
      ErrGreenGain: common.Int32, // #4486
      ErrBlueGain: common.Int32, // #4498
      ErrVRedGain: common.Int32, // #4510
    }),
  ],
  'ChipDP3246CommonRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246CommonRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246Common.decompiled.cs:4306
 */
export const ChipDP3246CommonRGBVExtendProperty: t.Type<
  ChipDP3246CommonRGBVExtendProperty,
  ChipDP3246CommonRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3246CommonRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246CommonRGBVExtendProperty') }),
  ],
  'ChipDP3246CommonRGBVExtendProperty',
);
export interface ChipDP3246CommonRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3246CommonExtendProperty;
  GreenProperty?: ChipDP3246CommonExtendProperty;
  BlueProperty?: ChipDP3246CommonExtendProperty;
  VRedProperty?: ChipDP3246CommonExtendProperty;
  ClkDataTransMode?: number;
  BlackScreenEnergySaving?: boolean;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3246CommonRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3246CommonExtendPropertyEncoded;
  GreenProperty?: ChipDP3246CommonExtendPropertyEncoded;
  BlueProperty?: ChipDP3246CommonExtendPropertyEncoded;
  VRedProperty?: ChipDP3246CommonExtendPropertyEncoded;
  ClkDataTransMode?: number;
  BlackScreenEnergySaving?: boolean;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3246CommonRGBVExtendProperty extends ChipDP3246CommonRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3246CommonRGBVExtendProperty';
}
export interface ChipDP3246CommonRGBVExtendPropertyEncoded extends ChipDP3246CommonRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3246CommonRGBVExtendProperty';
}
