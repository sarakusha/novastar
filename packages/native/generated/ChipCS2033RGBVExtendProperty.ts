import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCS2033ExtendProperty,
  ChipCS2033ExtendPropertyEncoded,
} from './ChipCS2033ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCS2033RGBVExtendPropertyBase: t.Type<
  ChipCS2033RGBVExtendPropertyBase,
  ChipCS2033RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCS2033ExtendProperty, // #3382
      GreenProperty: ChipCS2033ExtendProperty, // #3384
      BlueProperty: ChipCS2033ExtendProperty, // #3386
      VRedProperty: ChipCS2033ExtendProperty, // #3388
      IsOpenLowGrayOptimize: common.Bool, // #3413
      EnGCLKMutiRate: common.Bool, // #3425
      SubField: common.UInt8, // #3439
      GrayDepth: common.UInt8, // #3460
      IsAdvancedMode: common.Bool, // #3484
      IsUseNewModule: common.Bool, // #3496
      FirstDataLen: common.Int32, // #3498
      FirstStartIndex: common.Int32, // #3500
      FirstRegisterAddr: common.Int32, // #3502
      SecondDataLen: common.Int32, // #3504
      SecondStartIndex: common.Int32, // #3506
      SecondRegisterAddr: common.Int32, // #3508
      ThirdDataLen: common.Int32, // #3510
      ThirdDataStartIndex: common.Int32, // #3512
      ThirdRegisterAddr: common.Int32, // #3514
      FourthDataLen: common.Int32, // #3516
      FourthStartIndex: common.Int32, // #3518
      FourthRegisterAddr: common.Int32, // #3520
    }),
  ],
  'ChipCS2033RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCS2033RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCS2033.decompiled.cs:3377
 */
export const ChipCS2033RGBVExtendProperty: t.Type<
  ChipCS2033RGBVExtendProperty,
  ChipCS2033RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCS2033RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCS2033RGBVExtendProperty') }),
  ],
  'ChipCS2033RGBVExtendProperty',
);
export interface ChipCS2033RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCS2033ExtendProperty;
  GreenProperty?: ChipCS2033ExtendProperty;
  BlueProperty?: ChipCS2033ExtendProperty;
  VRedProperty?: ChipCS2033ExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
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
}
export interface ChipCS2033RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCS2033ExtendPropertyEncoded;
  GreenProperty?: ChipCS2033ExtendPropertyEncoded;
  BlueProperty?: ChipCS2033ExtendPropertyEncoded;
  VRedProperty?: ChipCS2033ExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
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
}
export interface ChipCS2033RGBVExtendProperty extends ChipCS2033RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCS2033RGBVExtendProperty';
}
export interface ChipCS2033RGBVExtendPropertyEncoded extends ChipCS2033RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCS2033RGBVExtendProperty';
}
