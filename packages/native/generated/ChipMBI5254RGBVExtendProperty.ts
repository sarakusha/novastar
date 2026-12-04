import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5254ExtendProperty } from './ChipMBI5254ExtendProperty'; // import
export const ChipMBI5254RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14,
    }),
    t.partial({
      RedProperty: ChipMBI5254ExtendProperty, // #1343
      GreenProperty: ChipMBI5254ExtendProperty, // #1345
      BlueProperty: ChipMBI5254ExtendProperty, // #1347
      VRedProperty: ChipMBI5254ExtendProperty, // #1349
      IsUseNewModule: common.Bool, // #1359
      ChipLibVersion: common.UInt8, // #1361
      FailureLEDElimination: common.Bool, // #1363
      GclkAddedNumer: common.UInt8, // #1377
      EnGCLKMutiRate: common.Bool, // #1391
      SubField: common.UInt8, // #1405
      GrayDepth: common.UInt8, // #1419
      ScanCount: common.UInt8, // #1443
      IsAdvancedMode: common.Bool, // #1460
      SpecialDataLen: common.Int32, // #1472
      SpecialRegisterAddr: common.UInt32, // #1474
      FirstDataLen: common.Int32, // #1476
      FirstStartIndex: common.Int32, // #1478
      FirstRegisterAddr: common.Int32, // #1480
      ThirdDataLen: common.Int32,
    }),
  ],
  'ChipMBI5254RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5254RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5254.decompiled.cs:1338
 */
export const ChipMBI5254RGBVExtendProperty = t.intersection(
  [
    ChipMBI5254RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5254RGBVExtendProperty') }),
  ],
  'ChipMBI5254RGBVExtendProperty',
);
export interface ChipMBI5254RGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5254RGBVExtendProperty
> {
  RedProperty?: ChipMBI5254ExtendProperty;
  GreenProperty?: ChipMBI5254ExtendProperty;
  BlueProperty?: ChipMBI5254ExtendProperty;
  VRedProperty?: ChipMBI5254ExtendProperty;
}
