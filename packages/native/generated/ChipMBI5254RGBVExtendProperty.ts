import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5254ExtendProperty,
  ChipMBI5254ExtendPropertyEncoded,
} from './ChipMBI5254ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5254RGBVExtendPropertyBase: t.Type<
  ChipMBI5254RGBVExtendPropertyBase,
  ChipMBI5254RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
export const ChipMBI5254RGBVExtendProperty: t.Type<
  ChipMBI5254RGBVExtendProperty,
  ChipMBI5254RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5254RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5254RGBVExtendProperty') }),
  ],
  'ChipMBI5254RGBVExtendProperty',
);
export interface ChipMBI5254RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5254ExtendProperty;
  GreenProperty?: ChipMBI5254ExtendProperty;
  BlueProperty?: ChipMBI5254ExtendProperty;
  VRedProperty?: ChipMBI5254ExtendProperty;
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
export interface ChipMBI5254RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5254ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5254ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5254ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5254ExtendPropertyEncoded;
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
export interface ChipMBI5254RGBVExtendProperty extends ChipMBI5254RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5254RGBVExtendProperty';
}
export interface ChipMBI5254RGBVExtendPropertyEncoded extends ChipMBI5254RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5254RGBVExtendProperty';
}
