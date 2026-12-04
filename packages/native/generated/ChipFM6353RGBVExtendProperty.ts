import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6353ExtendProperty,
  ChipFM6353ExtendPropertyEncoded,
} from './ChipFM6353ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6353RGBVExtendPropertyBase: t.Type<
  ChipFM6353RGBVExtendPropertyBase,
  ChipFM6353RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedModel: common.Bool_true, // #1229
      EnhancedModeGrade: common.UInt8_0,
    }),
    t.partial({
      ScanNumber: common.UInt8, // #1259
      PartNumRef: common.UInt8, // #1274
      IsAberrationOptimize: common.Bool, // #1289
      LowAshPitsImprove: common.UInt8, // #1304
      IsStarSwipPoint: common.Bool, // #1319
      RedProperty: ChipFM6353ExtendProperty, // #1334
      GreenProperty: ChipFM6353ExtendProperty, // #1347
      BlueProperty: ChipFM6353ExtendProperty, // #1360
      IsUseNewModule: common.Bool, // #1386
      ThirdDataLen: common.Int32, // #1406
      ThirdDataStartIndex: common.Int32, // #1408
      ThirdRegisterAddr: common.Int32, // #1410
      FourthDataLen: common.Int32, // #1412
      FourthStartIndex: common.Int32, // #1414
      FourthRegisterAddr: common.Int32,
    }),
  ],
  'ChipFM6353RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6353RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6353.decompiled.cs:1204
 */
export const ChipFM6353RGBVExtendProperty: t.Type<
  ChipFM6353RGBVExtendProperty,
  ChipFM6353RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6353RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6353RGBVExtendProperty') }),
  ],
  'ChipFM6353RGBVExtendProperty',
);
export interface ChipFM6353RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedModel: boolean;
  EnhancedModeGrade: number;
  ScanNumber?: number;
  PartNumRef?: number;
  IsAberrationOptimize?: boolean;
  LowAshPitsImprove?: number;
  IsStarSwipPoint?: boolean;
  RedProperty?: ChipFM6353ExtendProperty;
  GreenProperty?: ChipFM6353ExtendProperty;
  BlueProperty?: ChipFM6353ExtendProperty;
  IsUseNewModule?: boolean;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
}
export interface ChipFM6353RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedModel: boolean;
  EnhancedModeGrade: number;
  ScanNumber?: number;
  PartNumRef?: number;
  IsAberrationOptimize?: boolean;
  LowAshPitsImprove?: number;
  IsStarSwipPoint?: boolean;
  RedProperty?: ChipFM6353ExtendPropertyEncoded;
  GreenProperty?: ChipFM6353ExtendPropertyEncoded;
  BlueProperty?: ChipFM6353ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
}
export interface ChipFM6353RGBVExtendProperty extends ChipFM6353RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6353RGBVExtendProperty';
}
export interface ChipFM6353RGBVExtendPropertyEncoded extends ChipFM6353RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6353RGBVExtendProperty';
}
