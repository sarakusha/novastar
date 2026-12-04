import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5252BExtendProperty,
  ChipMBI5252BExtendPropertyEncoded,
} from './ChipMBI5252BExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5252BRGBVExtendPropertyBase: t.Type<
  ChipMBI5252BRGBVExtendPropertyBase,
  ChipMBI5252BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipMBI5252BRGBVExtendProperty: t.Type<
  ChipMBI5252BRGBVExtendProperty,
  ChipMBI5252BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5252BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5252BRGBVExtendProperty') }),
  ],
  'ChipMBI5252BRGBVExtendProperty',
);
export interface ChipMBI5252BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5252BExtendProperty;
  GreenProperty?: ChipMBI5252BExtendProperty;
  BlueProperty?: ChipMBI5252BExtendProperty;
  VRedProperty?: ChipMBI5252BExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
}
export interface ChipMBI5252BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5252BExtendPropertyEncoded;
  GreenProperty?: ChipMBI5252BExtendPropertyEncoded;
  BlueProperty?: ChipMBI5252BExtendPropertyEncoded;
  VRedProperty?: ChipMBI5252BExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
}
export interface ChipMBI5252BRGBVExtendProperty extends ChipMBI5252BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5252BRGBVExtendProperty';
}
export interface ChipMBI5252BRGBVExtendPropertyEncoded extends ChipMBI5252BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5252BRGBVExtendProperty';
}
