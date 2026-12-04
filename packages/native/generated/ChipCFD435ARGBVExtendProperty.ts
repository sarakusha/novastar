import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD435AExtendProperty,
  ChipCFD435AExtendPropertyEncoded,
} from './ChipCFD435AExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD435ARGBVExtendPropertyBase: t.Type<
  ChipCFD435ARGBVExtendPropertyBase,
  ChipCFD435ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD435AExtendProperty, // #4184
      GreenProperty: ChipCFD435AExtendProperty, // #4186
      BlueProperty: ChipCFD435AExtendProperty, // #4188
      VRedProperty: ChipCFD435AExtendProperty, // #4190
      EnGCLKMutiRate: common.Bool, // #4215
      SubField: common.UInt8, // #4229
      GrayDepth: common.UInt8, // #4250
      IsAdvancedMode: common.Bool, // #4274
      IsUseNewModule: common.Bool, // #4286
      OpenTestToZero: common.Bool, // #4288
      FirstDataLen: common.Int32, // #4290
      FirstStartIndex: common.Int32, // #4292
      FirstRegisterAddr: common.Int32, // #4294
      SecondDataLen: common.Int32, // #4296
      SecondStartIndex: common.Int32, // #4298
      SecondRegisterAddr: common.Int32, // #4300
      ThirdDataLen: common.Int32, // #4302
      ThirdDataStartIndex: common.Int32, // #4304
      ThirdRegisterAddr: common.Int32, // #4306
      FourthDataLen: common.Int32, // #4308
      FourthStartIndex: common.Int32, // #4310
      FourthRegisterAddr: common.Int32, // #4312
      PointDetectParameter, // #4385
    }),
  ],
  'ChipCFD435ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD435ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD435A.decompiled.cs:4179
 */
export const ChipCFD435ARGBVExtendProperty: t.Type<
  ChipCFD435ARGBVExtendProperty,
  ChipCFD435ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD435ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD435ARGBVExtendProperty') }),
  ],
  'ChipCFD435ARGBVExtendProperty',
);
export interface ChipCFD435ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD435AExtendProperty;
  GreenProperty?: ChipCFD435AExtendProperty;
  BlueProperty?: ChipCFD435AExtendProperty;
  VRedProperty?: ChipCFD435AExtendProperty;
  EnGCLKMutiRate?: boolean;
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
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipCFD435ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD435AExtendPropertyEncoded;
  GreenProperty?: ChipCFD435AExtendPropertyEncoded;
  BlueProperty?: ChipCFD435AExtendPropertyEncoded;
  VRedProperty?: ChipCFD435AExtendPropertyEncoded;
  EnGCLKMutiRate?: boolean;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipCFD435ARGBVExtendProperty extends ChipCFD435ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD435ARGBVExtendProperty';
}
export interface ChipCFD435ARGBVExtendPropertyEncoded extends ChipCFD435ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD435ARGBVExtendProperty';
}
