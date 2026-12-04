import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6363ExtendProperty,
  ChipFM6363ExtendPropertyEncoded,
} from './ChipFM6363ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6363RGBVExtendPropertyBase: t.Type<
  ChipFM6363RGBVExtendPropertyBase,
  ChipFM6363RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipFM6363ExtendProperty, // #1185
      GreenProperty: ChipFM6363ExtendProperty, // #1187
      BlueProperty: ChipFM6363ExtendProperty, // #1189
      VRedProperty: ChipFM6363ExtendProperty, // #1191
      ScanCount: common.UInt8, // #1197
      LowAshPitsImprove: common.UInt8, // #1211
      IsAberrationOptimize: common.Bool, // #1225
      IsStarSwipPoint: common.Bool, // #1239
      IsAdvancedModel: common.Bool, // #1253
      IsUseNewModule: common.Bool, // #1265
      ChipLibVersion: common.UInt8, // #1267
      ThirdDataLen: common.Int32, // #1397
      ThirdDataStartIndex: common.Int32, // #1399
      ThirdRegisterAddr: common.Int32, // #1401
      FourthDataLen: common.Int32, // #1403
      FourthStartIndex: common.Int32, // #1405
      FourthRegisterAddr: common.Int32, // #1407
      FifthDataLen: common.Int32, // #1409
      FifthStartIndex: common.Int32, // #1411
      FifthRegisterAddr: common.Int32, // #1413
      SixthDataLen: common.Int32, // #1415
      SixthStartIndex: common.Int32, // #1417
      SixthRegisterAddr: common.Int32, // #1419
    }),
  ],
  'ChipFM6363RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6363RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6363.decompiled.cs:1180
 */
export const ChipFM6363RGBVExtendProperty: t.Type<
  ChipFM6363RGBVExtendProperty,
  ChipFM6363RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6363RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6363RGBVExtendProperty') }),
  ],
  'ChipFM6363RGBVExtendProperty',
);
export interface ChipFM6363RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipFM6363ExtendProperty;
  GreenProperty?: ChipFM6363ExtendProperty;
  BlueProperty?: ChipFM6363ExtendProperty;
  VRedProperty?: ChipFM6363ExtendProperty;
  ScanCount?: number;
  LowAshPitsImprove?: number;
  IsAberrationOptimize?: boolean;
  IsStarSwipPoint?: boolean;
  IsAdvancedModel?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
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
}
export interface ChipFM6363RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipFM6363ExtendPropertyEncoded;
  GreenProperty?: ChipFM6363ExtendPropertyEncoded;
  BlueProperty?: ChipFM6363ExtendPropertyEncoded;
  VRedProperty?: ChipFM6363ExtendPropertyEncoded;
  ScanCount?: number;
  LowAshPitsImprove?: number;
  IsAberrationOptimize?: boolean;
  IsStarSwipPoint?: boolean;
  IsAdvancedModel?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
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
}
export interface ChipFM6363RGBVExtendProperty extends ChipFM6363RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6363RGBVExtendProperty';
}
export interface ChipFM6363RGBVExtendPropertyEncoded extends ChipFM6363RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6363RGBVExtendProperty';
}
