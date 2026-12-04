import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6373CExtendProperty,
  ChipFM6373CExtendPropertyEncoded,
} from './ChipFM6373CExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6373CRGBVExtendPropertyBase: t.Type<
  ChipFM6373CRGBVExtendPropertyBase,
  ChipFM6373CRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_42,
    }),
    t.partial({
      RedProperty: ChipFM6373CExtendProperty, // #1350
      GreenProperty: ChipFM6373CExtendProperty, // #1352
      BlueProperty: ChipFM6373CExtendProperty, // #1354
      VRedProperty: ChipFM6373CExtendProperty, // #1356
      RefNumPerVs: common.UInt16, // #1358
      SubField: common.UInt8, // #1372
      ScanType, // #1386
      IsAdvancedMode: common.Bool, // #1404
      SaveSetSubfieldByMySelfToConfigfile: common.Bool, // #1416
      LowGreyPittingOptimization: common.UInt8, // #1428
      CouplingEnhancedMode: common.Bool, // #1442
      SpecialDataLen: common.Int32, // #1456
      SpecialRegisterAddr: common.UInt32, // #1458
      IsUseNewModule: common.Bool, // #1545
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipFM6373CRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6373CRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6373C.decompiled.cs:1347
 */
export const ChipFM6373CRGBVExtendProperty: t.Type<
  ChipFM6373CRGBVExtendProperty,
  ChipFM6373CRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6373CRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6373CRGBVExtendProperty') }),
  ],
  'ChipFM6373CRGBVExtendProperty',
);
export interface ChipFM6373CRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipFM6373CExtendProperty;
  GreenProperty?: ChipFM6373CExtendProperty;
  BlueProperty?: ChipFM6373CExtendProperty;
  VRedProperty?: ChipFM6373CExtendProperty;
  RefNumPerVs?: number;
  SubField?: number;
  ScanType?: ScanTypeEnum;
  IsAdvancedMode?: boolean;
  SaveSetSubfieldByMySelfToConfigfile?: boolean;
  LowGreyPittingOptimization?: number;
  CouplingEnhancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6373CRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipFM6373CExtendPropertyEncoded;
  GreenProperty?: ChipFM6373CExtendPropertyEncoded;
  BlueProperty?: ChipFM6373CExtendPropertyEncoded;
  VRedProperty?: ChipFM6373CExtendPropertyEncoded;
  RefNumPerVs?: number;
  SubField?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  IsAdvancedMode?: boolean;
  SaveSetSubfieldByMySelfToConfigfile?: boolean;
  LowGreyPittingOptimization?: number;
  CouplingEnhancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipFM6373CRGBVExtendProperty extends ChipFM6373CRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6373CRGBVExtendProperty';
}
export interface ChipFM6373CRGBVExtendPropertyEncoded extends ChipFM6373CRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6373CRGBVExtendProperty';
}
