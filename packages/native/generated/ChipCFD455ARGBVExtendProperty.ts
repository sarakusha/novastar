import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD455AExtendProperty,
  ChipCFD455AExtendPropertyEncoded,
} from './ChipCFD455AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD455ARGBVExtendPropertyBase: t.Type<
  ChipCFD455ARGBVExtendPropertyBase,
  ChipCFD455ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD455AExtendProperty, // #3567
      GreenProperty: ChipCFD455AExtendProperty, // #3569
      BlueProperty: ChipCFD455AExtendProperty, // #3571
      VRedProperty: ChipCFD455AExtendProperty, // #3573
      EnGCLKMutiRate: common.Bool, // #3598
      GclkDoubleLine: common.Bool, // #3612
      SubField: common.UInt8, // #3626
      GrayDepth: common.UInt8, // #3647
      IsAdvancedMode: common.Bool, // #3671
      IsUseNewModule: common.Bool, // #3683
      OpenTestToZero: common.Bool, // #3685
      FirstDataLen: common.Int32, // #3687
      FirstStartIndex: common.Int32, // #3689
      FirstRegisterAddr: common.Int32, // #3691
      SecondDataLen: common.Int32, // #3693
      SecondStartIndex: common.Int32, // #3695
      SecondRegisterAddr: common.Int32, // #3697
      ThirdDataLen: common.Int32, // #3699
      ThirdDataStartIndex: common.Int32, // #3701
      ThirdRegisterAddr: common.Int32, // #3703
      FourthDataLen: common.Int32, // #3705
      FourthStartIndex: common.Int32, // #3707
      FourthRegisterAddr: common.Int32, // #3709
    }),
  ],
  'ChipCFD455ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD455ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD455A.decompiled.cs:3562
 */
export const ChipCFD455ARGBVExtendProperty: t.Type<
  ChipCFD455ARGBVExtendProperty,
  ChipCFD455ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD455ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD455ARGBVExtendProperty') }),
  ],
  'ChipCFD455ARGBVExtendProperty',
);
export interface ChipCFD455ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD455AExtendProperty;
  GreenProperty?: ChipCFD455AExtendProperty;
  BlueProperty?: ChipCFD455AExtendProperty;
  VRedProperty?: ChipCFD455AExtendProperty;
  EnGCLKMutiRate?: boolean;
  GclkDoubleLine?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  OpenTestToZero?: boolean;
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
export interface ChipCFD455ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD455AExtendPropertyEncoded;
  GreenProperty?: ChipCFD455AExtendPropertyEncoded;
  BlueProperty?: ChipCFD455AExtendPropertyEncoded;
  VRedProperty?: ChipCFD455AExtendPropertyEncoded;
  EnGCLKMutiRate?: boolean;
  GclkDoubleLine?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  OpenTestToZero?: boolean;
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
export interface ChipCFD455ARGBVExtendProperty extends ChipCFD455ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD455ARGBVExtendProperty';
}
export interface ChipCFD455ARGBVExtendPropertyEncoded extends ChipCFD455ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD455ARGBVExtendProperty';
}
