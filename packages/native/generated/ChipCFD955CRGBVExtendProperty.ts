import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD955CExtendProperty,
  ChipCFD955CExtendPropertyEncoded,
} from './ChipCFD955CExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD955CRGBVExtendPropertyBase: t.Type<
  ChipCFD955CRGBVExtendPropertyBase,
  ChipCFD955CRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_DATALENGTH: common.Int32_8, // #3433
      REG_LENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipCFD955CExtendProperty, // #3445
      GreenProperty: ChipCFD955CExtendProperty, // #3447
      BlueProperty: ChipCFD955CExtendProperty, // #3449
      VRedProperty: ChipCFD955CExtendProperty, // #3451
      IsOpenLowGrayOptimize: common.Bool, // #3453
      GclkToDclkNum: common.UInt8, // #3465
      SubField: common.UInt8, // #3494
      GrayDepth: common.UInt8, // #3515
      IsAdvancedMode: common.Bool, // #3529
      IsUseNewModule: common.Bool, // #3541
      PLLFreqDivision: common.UInt8, // #3543
      PLLFreqDoubling: common.UInt8, // #3557
      GrayClkSelect: common.UInt8, // #3571
      GrayStrength: common.Bool, // #3585
      FirstDataLen: common.Int32, // #3661
      FirstStartIndex: common.Int32, // #3663
      FirstRegisterAddr: common.Int32, // #3665
      SecondDataLen: common.Int32, // #3667
      SecondStartIndex: common.Int32, // #3669
      SecondRegisterAddr: common.Int32, // #3671
      ThirdDataLen: common.Int32, // #3673
      ThirdDataStartIndex: common.Int32, // #3675
      ThirdRegisterAddr: common.Int32, // #3677
      FourthDataLen: common.Int32, // #3679
      FourthStartIndex: common.Int32, // #3681
      FourthRegisterAddr: common.Int32, // #3683
      FifthDataLen: common.Int32, // #3685
      FifthStartIndex: common.Int32, // #3687
      FifthRegisterAddr: common.Int32, // #3689
      SixthDataLen: common.Int32, // #3691
      SixthStartIndex: common.Int32, // #3693
      SixthRegisterAddr: common.Int32, // #3695
      SpecialDataLen: common.Int32, // #3697
      SpecialRegisterAddr: common.UInt32, // #3699
      PointDetectParameter,
    }),
  ],
  'ChipCFD955CRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD955CRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD955C.decompiled.cs:3432
 */
export const ChipCFD955CRGBVExtendProperty: t.Type<
  ChipCFD955CRGBVExtendProperty,
  ChipCFD955CRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD955CRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD955CRGBVExtendProperty') }),
  ],
  'ChipCFD955CRGBVExtendProperty',
);
export interface ChipCFD955CRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_DATALENGTH: number;
  REG_LENGTH: number;
  RedProperty?: ChipCFD955CExtendProperty;
  GreenProperty?: ChipCFD955CExtendProperty;
  BlueProperty?: ChipCFD955CExtendProperty;
  VRedProperty?: ChipCFD955CExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  GclkToDclkNum?: number;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GrayClkSelect?: number;
  GrayStrength?: boolean;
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
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipCFD955CRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_DATALENGTH: number;
  REG_LENGTH: number;
  RedProperty?: ChipCFD955CExtendPropertyEncoded;
  GreenProperty?: ChipCFD955CExtendPropertyEncoded;
  BlueProperty?: ChipCFD955CExtendPropertyEncoded;
  VRedProperty?: ChipCFD955CExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  GclkToDclkNum?: number;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  GrayClkSelect?: number;
  GrayStrength?: boolean;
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
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipCFD955CRGBVExtendProperty extends ChipCFD955CRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD955CRGBVExtendProperty';
}
export interface ChipCFD955CRGBVExtendPropertyEncoded extends ChipCFD955CRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD955CRGBVExtendProperty';
}
