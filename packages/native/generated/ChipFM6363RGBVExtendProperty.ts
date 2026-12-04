import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipFM6363ExtendProperty } from './ChipFM6363ExtendProperty'; // import
export const ChipFM6363RGBVExtendPropertyBase = t.intersection(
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
export const ChipFM6363RGBVExtendProperty = t.intersection(
  [
    ChipFM6363RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6363RGBVExtendProperty') }),
  ],
  'ChipFM6363RGBVExtendProperty',
);
export interface ChipFM6363RGBVExtendProperty extends t.TypeOf<
  typeof ChipFM6363RGBVExtendProperty
> {
  RedProperty?: ChipFM6363ExtendProperty;
  GreenProperty?: ChipFM6363ExtendProperty;
  BlueProperty?: ChipFM6363ExtendProperty;
  VRedProperty?: ChipFM6363ExtendProperty;
}
