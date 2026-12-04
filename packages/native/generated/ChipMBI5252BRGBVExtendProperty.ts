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
      RedProperty: ChipMBI5252BExtendProperty, // #1388
      GreenProperty: ChipMBI5252BExtendProperty, // #1390
      BlueProperty: ChipMBI5252BExtendProperty, // #1392
      VRedProperty: ChipMBI5252BExtendProperty, // #1394
      IsUseNewModule: common.Bool, // #1404
      ChipLibVersion: common.UInt8, // #1406
      FailureLEDElimination: common.Bool, // #1408
      GclkAddedNumer: common.UInt8, // #1422
      EnGCLKMutiRate: common.Bool, // #1436
      SubField: common.UInt8, // #1450
      GrayDepth: common.UInt8, // #1464
      ScanCount: common.UInt8, // #1488
      IsAdvancedMode: common.Bool, // #1505
      SpecialDataLen: common.Int32, // #1517
      SpecialRegisterAddr: common.UInt32, // #1519
      FirstDataLen: common.Int32, // #1521
      FirstStartIndex: common.Int32, // #1523
      FirstRegisterAddr: common.Int32, // #1525
      ThirdDataLen: common.Int32,
    }),
  ],
  'ChipMBI5252BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5252BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5252B.decompiled.cs:1385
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
