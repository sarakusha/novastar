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
      totalGclkUnitNumPerScanTemp: common.Int32_0, // #4882
      IsAdvancedMode: common.Bool_false,
    }),
    t.partial({
      RedExtendProperty: ChipMY9758AExtendProperty, // #4858
      GreenExtendProperty: ChipMY9758AExtendProperty, // #4860
      BlueExtendProperty: ChipMY9758AExtendProperty, // #4862
      VRedExtendProperty: ChipMY9758AExtendProperty, // #4866
      IsUseNewModule: common.Bool, // #4884
      SpecialDataLen: common.Int32, // #4896
      SpecialRegisterAddr: common.UInt32, // #4898
      BadPointMode: common.UInt8, // #4900
      SingleAndDoubleSelect: common.UInt8, // #4919
      EditScanningSequence: common.Bool, // #4941
      Hibernate: common.Bool, // #4953
      RCompensationCoarseNum: common.UInt8, // #5046
      GCompensationCoarseNum: common.UInt8, // #5058
      BCompensationCoarseNum: common.UInt8, // #5070
      RCompensationSmallNum: common.UInt8, // #5082
      GCompensationSmallNum: common.UInt8, // #5094
      BCompensationSmallNum: common.UInt8, // #5106
      WatchDog: common.UInt8, // #5118
      ScanningSequence: common.UInt8, // #5130
      ScanningMode: common.UInt8, // #5142
      DCLKMode: common.UInt8, // #5154
      TB: common.UInt16, // #5170
      TC: common.UInt16, // #5182
      ScanCount: common.UInt8, // #5194
      MutiRate: common.UInt8, // #5208
      GrayScaleElevate: common.UInt8, // #5220
      CompensationTime: common.UInt8, // #5232
      VanishingShadowTime: common.UInt8, // #5244
      FirstDataLen: common.Int32, // #5256
      FirstStartIndex: common.Int32, // #5258
      FirstRegisterAddr: common.Int32, // #5260
      SeventhRegisterAddr: common.Int32, // #5262
      EigthRegisterAddr: common.Int32, // #5264
      SecondDataLen: common.Int32, // #5266
      SecondStartIndex: common.Int32, // #5268
      SecondRegisterAddr: common.Int32, // #5270
      ThirdDataLen: common.Int32, // #5272
      ThirdDataStartIndex: common.Int32, // #5274
      ThirdRegisterAddr: common.Int32, // #5276
      PointDetectParameter,
    }),
  ],
  'ChipMY9758ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9758ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMY9758A.decompiled.cs:4853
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
