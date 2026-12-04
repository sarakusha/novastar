import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5252BExtendProperty } from './ChipMBI5252BExtendProperty'; // import
export const ChipMBI5252BRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14,
    }),
    t.partial({
      RedProperty: ChipMBI5252BExtendProperty, // #1394
      GreenProperty: ChipMBI5252BExtendProperty, // #1396
      BlueProperty: ChipMBI5252BExtendProperty, // #1398
      VRedProperty: ChipMBI5252BExtendProperty, // #1400
      IsUseNewModule: common.Bool, // #1410
      ChipLibVersion: common.UInt8, // #1412
      FailureLEDElimination: common.Bool, // #1414
      GclkAddedNumer: common.UInt8, // #1428
      EnGCLKMutiRate: common.Bool, // #1442
      SubField: common.UInt8, // #1456
      GrayDepth: common.UInt8, // #1470
      ScanCount: common.UInt8, // #1494
      IsAdvancedMode: common.Bool, // #1511
      SpecialDataLen: common.Int32, // #1523
      SpecialRegisterAddr: common.UInt32, // #1525
      FirstDataLen: common.Int32, // #1527
      FirstStartIndex: common.Int32, // #1529
      FirstRegisterAddr: common.Int32, // #1531
      ThirdDataLen: common.Int32,
    }),
  ],
  'ChipMBI5252BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5252BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5252B.decompiled.cs:1389
 */
export const ChipMBI5252BRGBVExtendProperty = t.intersection(
  [
    ChipMBI5252BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5252BRGBVExtendProperty') }),
  ],
  'ChipMBI5252BRGBVExtendProperty',
);
export interface ChipMBI5252BRGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5252BRGBVExtendProperty
> {
  RedProperty?: ChipMBI5252BExtendProperty;
  GreenProperty?: ChipMBI5252BExtendProperty;
  BlueProperty?: ChipMBI5252BExtendProperty;
  VRedProperty?: ChipMBI5252BExtendProperty;
}
