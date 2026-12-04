import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMY9758ExtendProperty } from './ChipMY9758ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipMY9758RGBVExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.ChipMY9758.decompiled.cs:1476
 */
export const ChipMY9758RGBVExtendProperty = t.intersection(
  [
    ChipMY9758RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9758RGBVExtendProperty') }),
  ],
  'ChipMY9758RGBVExtendProperty',
);
export interface ChipMY9758RGBVExtendProperty extends t.TypeOf<
  typeof ChipMY9758RGBVExtendProperty
> {
  RedExtendProperty?: ChipMY9758ExtendProperty;
  GreenExtendProperty?: ChipMY9758ExtendProperty;
  BlueExtendProperty?: ChipMY9758ExtendProperty;
  VRedExtendProperty?: ChipMY9758ExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
