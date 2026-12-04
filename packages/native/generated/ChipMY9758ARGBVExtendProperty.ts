import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMY9758AExtendProperty,
  ChipMY9758AExtendPropertyEncoded,
} from './ChipMY9758AExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9758ARGBVExtendPropertyBase: t.Type<
  ChipMY9758ARGBVExtendPropertyBase,
  ChipMY9758ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      totalGclkUnitNumPerScanTemp: common.Int32_0, // #4892
      IsAdvancedMode: common.Bool_false,
    }),
    t.partial({
      RedExtendProperty: ChipMY9758AExtendProperty, // #4868
      GreenExtendProperty: ChipMY9758AExtendProperty, // #4870
      BlueExtendProperty: ChipMY9758AExtendProperty, // #4872
      VRedExtendProperty: ChipMY9758AExtendProperty, // #4876
      IsUseNewModule: common.Bool, // #4894
      SpecialDataLen: common.Int32, // #4906
      SpecialRegisterAddr: common.UInt32, // #4908
      BadPointMode: common.UInt8, // #4910
      SingleAndDoubleSelect: common.UInt8, // #4929
      EditScanningSequence: common.Bool, // #4951
      Hibernate: common.Bool, // #4964
      RCompensationCoarseNum: common.UInt8, // #5057
      GCompensationCoarseNum: common.UInt8, // #5069
      BCompensationCoarseNum: common.UInt8, // #5081
      RCompensationSmallNum: common.UInt8, // #5093
      GCompensationSmallNum: common.UInt8, // #5105
      BCompensationSmallNum: common.UInt8, // #5117
      WatchDog: common.UInt8, // #5129
      ScanningSequence: common.UInt8, // #5141
      ScanningMode: common.UInt8, // #5153
      DCLKMode: common.UInt8, // #5165
      TB: common.UInt16, // #5181
      TC: common.UInt16, // #5193
      ScanCount: common.UInt8, // #5205
      MutiRate: common.UInt8, // #5219
      GrayScaleElevate: common.UInt8, // #5231
      CompensationTime: common.UInt8, // #5243
      VanishingShadowTime: common.UInt8, // #5255
      FirstDataLen: common.Int32, // #5267
      FirstStartIndex: common.Int32, // #5269
      FirstRegisterAddr: common.Int32, // #5271
      SeventhRegisterAddr: common.Int32, // #5273
      EigthRegisterAddr: common.Int32, // #5275
      SecondDataLen: common.Int32, // #5277
      SecondStartIndex: common.Int32, // #5279
      SecondRegisterAddr: common.Int32, // #5281
      ThirdDataLen: common.Int32, // #5283
      ThirdDataStartIndex: common.Int32, // #5285
      ThirdRegisterAddr: common.Int32, // #5287
      PointDetectParameter,
    }),
  ],
  'ChipMY9758ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9758ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMY9758A.decompiled.cs:4863
 */
export const ChipMY9758ARGBVExtendProperty: t.Type<
  ChipMY9758ARGBVExtendProperty,
  ChipMY9758ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9758ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9758ARGBVExtendProperty') }),
  ],
  'ChipMY9758ARGBVExtendProperty',
);
export interface ChipMY9758ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedExtendProperty?: ChipMY9758AExtendProperty;
  GreenExtendProperty?: ChipMY9758AExtendProperty;
  BlueExtendProperty?: ChipMY9758AExtendProperty;
  VRedExtendProperty?: ChipMY9758AExtendProperty;
  totalGclkUnitNumPerScanTemp: number;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BadPointMode?: number;
  SingleAndDoubleSelect?: number;
  EditScanningSequence?: boolean;
  Hibernate?: boolean;
  RCompensationCoarseNum?: number;
  GCompensationCoarseNum?: number;
  BCompensationCoarseNum?: number;
  RCompensationSmallNum?: number;
  GCompensationSmallNum?: number;
  BCompensationSmallNum?: number;
  WatchDog?: number;
  ScanningSequence?: number;
  ScanningMode?: number;
  DCLKMode?: number;
  TB?: number;
  TC?: number;
  ScanCount?: number;
  MutiRate?: number;
  GrayScaleElevate?: number;
  CompensationTime?: number;
  VanishingShadowTime?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SeventhRegisterAddr?: number;
  EigthRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipMY9758ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedExtendProperty?: ChipMY9758AExtendPropertyEncoded;
  GreenExtendProperty?: ChipMY9758AExtendPropertyEncoded;
  BlueExtendProperty?: ChipMY9758AExtendPropertyEncoded;
  VRedExtendProperty?: ChipMY9758AExtendPropertyEncoded;
  totalGclkUnitNumPerScanTemp: number;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BadPointMode?: number;
  SingleAndDoubleSelect?: number;
  EditScanningSequence?: boolean;
  Hibernate?: boolean;
  RCompensationCoarseNum?: number;
  GCompensationCoarseNum?: number;
  BCompensationCoarseNum?: number;
  RCompensationSmallNum?: number;
  GCompensationSmallNum?: number;
  BCompensationSmallNum?: number;
  WatchDog?: number;
  ScanningSequence?: number;
  ScanningMode?: number;
  DCLKMode?: number;
  TB?: number;
  TC?: number;
  ScanCount?: number;
  MutiRate?: number;
  GrayScaleElevate?: number;
  CompensationTime?: number;
  VanishingShadowTime?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SeventhRegisterAddr?: number;
  EigthRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipMY9758ARGBVExtendProperty extends ChipMY9758ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9758ARGBVExtendProperty';
}
export interface ChipMY9758ARGBVExtendPropertyEncoded extends ChipMY9758ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9758ARGBVExtendProperty';
}
