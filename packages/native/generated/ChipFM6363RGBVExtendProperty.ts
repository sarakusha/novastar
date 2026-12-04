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
      RedProperty: ChipFM6363ExtendProperty, // #1186
      GreenProperty: ChipFM6363ExtendProperty, // #1188
      BlueProperty: ChipFM6363ExtendProperty, // #1190
      VRedProperty: ChipFM6363ExtendProperty, // #1192
      ScanCount: common.UInt8, // #1198
      LowAshPitsImprove: common.UInt8, // #1212
      IsAberrationOptimize: common.Bool, // #1226
      IsStarSwipPoint: common.Bool, // #1240
      IsAdvancedModel: common.Bool, // #1254
      IsUseNewModule: common.Bool, // #1266
      ChipLibVersion: common.UInt8, // #1268
      ThirdDataLen: common.Int32, // #1398
      ThirdDataStartIndex: common.Int32, // #1400
      ThirdRegisterAddr: common.Int32, // #1402
      FourthDataLen: common.Int32, // #1404
      FourthStartIndex: common.Int32, // #1406
      FourthRegisterAddr: common.Int32, // #1408
      FifthDataLen: common.Int32, // #1410
      FifthStartIndex: common.Int32, // #1412
      FifthRegisterAddr: common.Int32, // #1414
      SixthDataLen: common.Int32, // #1416
      SixthStartIndex: common.Int32, // #1418
      SixthRegisterAddr: common.Int32, // #1420
    }),
  ],
  'ChipFM6363RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6363RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6363.decompiled.cs:1179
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
