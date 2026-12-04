import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6565EExtendProperty,
  ChipFM6565EExtendPropertyEncoded,
} from './ChipFM6565EExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6565ERGBVExtendPropertyBase: t.Type<
  ChipFM6565ERGBVExtendPropertyBase,
  ChipFM6565ERGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_42,
    }),
    t.partial({
      RedProperty: ChipFM6565EExtendProperty, // #51
      GreenProperty: ChipFM6565EExtendProperty, // #53
      BlueProperty: ChipFM6565EExtendProperty, // #55
      VRedProperty: ChipFM6565EExtendProperty, // #57
      RefNumPerVs: common.UInt16, // #59
      SubField: common.UInt8, // #73
      ScanType, // #87
      IsAdvancedMode: common.Bool, // #105
      SaveSetSubfieldByMySelfToConfigfile: common.Bool, // #172
      LowGreyPittingOptimization: common.UInt8, // #184
      CouplingEnhancedMode: common.Bool, // #198
      SpecialDataLen: common.Int32, // #212
      SpecialRegisterAddr: common.UInt32, // #214
      IsUseNewModule: common.Bool, // #301
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipFM6565ERGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6565ERGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6565E.decompiled.cs:48
 */
export const ChipFM6565ERGBVExtendProperty: t.Type<
  ChipFM6565ERGBVExtendProperty,
  ChipFM6565ERGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6565ERGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6565ERGBVExtendProperty') }),
  ],
  'ChipFM6565ERGBVExtendProperty',
);
export interface ChipFM6565ERGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipFM6565EExtendProperty;
  GreenProperty?: ChipFM6565EExtendProperty;
  BlueProperty?: ChipFM6565EExtendProperty;
  VRedProperty?: ChipFM6565EExtendProperty;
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
export interface ChipFM6565ERGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipFM6565EExtendPropertyEncoded;
  GreenProperty?: ChipFM6565EExtendPropertyEncoded;
  BlueProperty?: ChipFM6565EExtendPropertyEncoded;
  VRedProperty?: ChipFM6565EExtendPropertyEncoded;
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
export interface ChipFM6565ERGBVExtendProperty extends ChipFM6565ERGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6565ERGBVExtendProperty';
}
export interface ChipFM6565ERGBVExtendPropertyEncoded extends ChipFM6565ERGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6565ERGBVExtendProperty';
}
