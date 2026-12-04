import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5251ExtendProperty } from './ChipMBI5251ExtendProperty'; // import
export const ChipMBI5251RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI5251ExtendProperty, // #1257
      GreenProperty: ChipMBI5251ExtendProperty, // #1259
      BlueProperty: ChipMBI5251ExtendProperty, // #1261
      VRedProperty: ChipMBI5251ExtendProperty, // #1263
      IsUseNewModule: common.Bool, // #1271
      ChipLibVersion: common.UInt8, // #1273
      IsAdvancedMode: common.Bool, // #1350
      RedRegValueConfigFirst: common.UInt16, // #1362
      GreenRegValueConfigFirst: common.UInt16, // #1374
      BlueRegValueConfigFirst: common.UInt16, // #1386
      VRedRegValueConfigFirst: common.UInt16, // #1398
      RedRegValueConfigSecond: common.UInt16, // #1410
      GreenRegValueConfigSecond: common.UInt16, // #1422
      BlueRegValueConfigSecond: common.UInt16, // #1434
      VRedRegValueConfigSecond: common.UInt16, // #1446
      RedRegValueConfigThird: common.UInt16, // #1458
      GreenRegValueConfigThird: common.UInt16, // #1470
      BlueRegValueConfigThird: common.UInt16, // #1482
      VRedRegValueConfigThird: common.UInt16, // #1494
      RedRegValueConfigFour: common.UInt16, // #1506
      GreenRegValueConfigFour: common.UInt16, // #1518
      BlueRegValueConfigFour: common.UInt16, // #1530
      VRedRegValueConfigFour: common.UInt16, // #1542
      RedRegValueConfigFive: common.UInt16, // #1554
      GreenRegValueConfigFive: common.UInt16, // #1566
      BlueRegValueConfigFive: common.UInt16, // #1578
      VRedRegValueConfigFive: common.UInt16, // #1590
      RedRegValueConfigSix: common.UInt16, // #1602
      GreenRegValueConfigSix: common.UInt16, // #1614
      BlueRegValueConfigSix: common.UInt16, // #1626
      VRedRegValueConfigSix: common.UInt16, // #1638
    }),
  ],
  'ChipMBI5251RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5251RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5251.decompiled.cs:1250
 */
export const ChipMBI5251RGBVExtendProperty = t.intersection(
  [
    ChipMBI5251RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5251RGBVExtendProperty') }),
  ],
  'ChipMBI5251RGBVExtendProperty',
);
export interface ChipMBI5251RGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5251RGBVExtendProperty
> {
  RedProperty?: ChipMBI5251ExtendProperty;
  GreenProperty?: ChipMBI5251ExtendProperty;
  BlueProperty?: ChipMBI5251ExtendProperty;
  VRedProperty?: ChipMBI5251ExtendProperty;
}
