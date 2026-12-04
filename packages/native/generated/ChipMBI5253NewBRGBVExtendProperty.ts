import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5253NewBExtendProperty } from './ChipMBI5253NewBExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipMBI5253NewBRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14,
    }),
    t.partial({
      RedProperty: ChipMBI5253NewBExtendProperty, // #1345
      GreenProperty: ChipMBI5253NewBExtendProperty, // #1347
      BlueProperty: ChipMBI5253NewBExtendProperty, // #1349
      VRedProperty: ChipMBI5253NewBExtendProperty, // #1351
      IsUseNewModule: common.Bool, // #1353
      ChipLibVersion: common.UInt8, // #1355
      FailureLEDElimination: common.Bool, // #1357
      GclkAddedNumer: common.UInt8, // #1371
      EnGCLKMutiRate: common.Bool, // #1385
      SubField: common.UInt8, // #1399
      GrayDepth: common.UInt8, // #1413
      ScanCount: common.UInt8, // #1437
      IsAdvancedMode: common.Bool, // #1454
      IsGammaDllMode: common.Bool, // #1466
      SpecialDataLen: common.Int32, // #1479
      SpecialRegisterAddr: common.UInt32, // #1481
      FirstDataLen: common.Int32, // #1483
      FirstStartIndex: common.Int32, // #1485
      FirstRegisterAddr: common.Int32, // #1487
      ThirdDataLen: common.Int32, // #1489
      PointDetectParameter,
    }),
  ],
  'ChipMBI5253NewBRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5253NewBRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5253NewB.decompiled.cs:1336
 */
export const ChipMBI5253NewBRGBVExtendProperty = t.intersection(
  [
    ChipMBI5253NewBRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5253NewBRGBVExtendProperty') }),
  ],
  'ChipMBI5253NewBRGBVExtendProperty',
);
export interface ChipMBI5253NewBRGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5253NewBRGBVExtendProperty
> {
  RedProperty?: ChipMBI5253NewBExtendProperty;
  GreenProperty?: ChipMBI5253NewBExtendProperty;
  BlueProperty?: ChipMBI5253NewBExtendProperty;
  VRedProperty?: ChipMBI5253NewBExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
