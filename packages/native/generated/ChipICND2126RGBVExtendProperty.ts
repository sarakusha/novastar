import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND2126ExtendProperty } from './ChipICND2126ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipICND2126RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2126ExtendProperty, // #1353
      GreenProperty: ChipICND2126ExtendProperty, // #1355
      BlueProperty: ChipICND2126ExtendProperty, // #1357
      VRedProperty: ChipICND2126ExtendProperty, // #1359
      IsUseNewModule: common.Bool, // #1367
      ChipLibVersion: common.UInt8, // #1369
      IsAdvancedMode: common.Bool, // #1371
      PointDetectType: common.UInt8, // #1383
      SetSpecialBit9: common.UInt8, // #1395
      SetSpecialBit7: common.UInt8, // #1409
      FirstDataLen: common.Int32, // #1423
      FirstStartIndex: common.Int32, // #1425
      FirstRegisterAddr: common.Int32, // #1427
      SecondDataLen: common.Int32, // #1429
      SecondStartIndex: common.Int32, // #1431
      SecondRegisterAddr: common.Int32, // #1433
      PointDetectParameter, // #1518
    }),
  ],
  'ChipICND2126RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2126RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2126.decompiled.cs:1348
 */
export const ChipICND2126RGBVExtendProperty = t.intersection(
  [
    ChipICND2126RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2126RGBVExtendProperty') }),
  ],
  'ChipICND2126RGBVExtendProperty',
);
export interface ChipICND2126RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND2126RGBVExtendProperty
> {
  RedProperty?: ChipICND2126ExtendProperty;
  GreenProperty?: ChipICND2126ExtendProperty;
  BlueProperty?: ChipICND2126ExtendProperty;
  VRedProperty?: ChipICND2126ExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
