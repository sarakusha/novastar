import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMY9758ExtendProperty,
  ChipMY9758ExtendPropertyEncoded,
} from './ChipMY9758ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9758RGBVExtendPropertyBase: t.Type<
  ChipMY9758RGBVExtendPropertyBase,
  ChipMY9758RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_false,
    }),
    t.partial({
      RedExtendProperty: ChipMY9758ExtendProperty, // #1483
      GreenExtendProperty: ChipMY9758ExtendProperty, // #1485
      BlueExtendProperty: ChipMY9758ExtendProperty, // #1487
      VRedExtendProperty: ChipMY9758ExtendProperty, // #1489
      IsUseNewModule: common.Bool, // #1507
      SpecialDataLen: common.Int32, // #1519
      SpecialRegisterAddr: common.UInt32, // #1521
      BadPointMode: common.UInt8, // #1523
      SingleAndDoubleSelect: common.UInt8, // #1542
      DCLKMode: common.UInt8, // #1645
      ScanCount: common.UInt8, // #1661
      MutiRate: common.UInt8, // #1673
      GrayScaleElevate: common.UInt8, // #1685
      CompensationTime: common.UInt8, // #1697
      VanishingShadowTime: common.UInt8, // #1709
      FirstDataLen: common.Int32, // #1721
      FirstStartIndex: common.Int32, // #1723
      FirstRegisterAddr: common.Int32, // #1725
      SecondDataLen: common.Int32, // #1727
      SecondStartIndex: common.Int32, // #1729
      SecondRegisterAddr: common.Int32, // #1731
      PointDetectParameter,
    }),
  ],
  'ChipMY9758RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9758RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.ChipMY9758.decompiled.cs:1478
 */
export const ChipMY9758RGBVExtendProperty: t.Type<
  ChipMY9758RGBVExtendProperty,
  ChipMY9758RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9758RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9758RGBVExtendProperty') }),
  ],
  'ChipMY9758RGBVExtendProperty',
);
export interface ChipMY9758RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedExtendProperty?: ChipMY9758ExtendProperty;
  GreenExtendProperty?: ChipMY9758ExtendProperty;
  BlueExtendProperty?: ChipMY9758ExtendProperty;
  VRedExtendProperty?: ChipMY9758ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BadPointMode?: number;
  SingleAndDoubleSelect?: number;
  DCLKMode?: number;
  ScanCount?: number;
  MutiRate?: number;
  GrayScaleElevate?: number;
  CompensationTime?: number;
  VanishingShadowTime?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipMY9758RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedExtendProperty?: ChipMY9758ExtendPropertyEncoded;
  GreenExtendProperty?: ChipMY9758ExtendPropertyEncoded;
  BlueExtendProperty?: ChipMY9758ExtendPropertyEncoded;
  VRedExtendProperty?: ChipMY9758ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BadPointMode?: number;
  SingleAndDoubleSelect?: number;
  DCLKMode?: number;
  ScanCount?: number;
  MutiRate?: number;
  GrayScaleElevate?: number;
  CompensationTime?: number;
  VanishingShadowTime?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipMY9758RGBVExtendProperty extends ChipMY9758RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9758RGBVExtendProperty';
}
export interface ChipMY9758RGBVExtendPropertyEncoded extends ChipMY9758RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9758RGBVExtendProperty';
}
