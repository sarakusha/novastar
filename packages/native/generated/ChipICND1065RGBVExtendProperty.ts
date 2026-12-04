import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND1065ExtendProperty,
  ChipICND1065ExtendPropertyEncoded,
} from './ChipICND1065ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND1065RGBVExtendPropertyBase: t.Type<
  ChipICND1065RGBVExtendPropertyBase,
  ChipICND1065RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipICND1065ExtendProperty, // #517
      GreenProperty: ChipICND1065ExtendProperty, // #519
      BlueProperty: ChipICND1065ExtendProperty, // #521
      VRedProperty: ChipICND1065ExtendProperty, // #523
      RefNumPerVs: common.UInt16, // #529
      BeginTime: common.UInt8, // #543
      NumToSubFiled: common.UInt16, // #557
      SubField: common.UInt8, // #572
      ScanType, // #586
      GclkFreqP: common.UInt8, // #604
      GclkFreqM: common.UInt8, // #618
      GclkFreqN: common.UInt8, // #632
      IsAdvancedMode: common.Bool, // #646
      SpecialDataLen: common.Int32, // #662
      SpecialRegisterAddr: common.UInt32, // #664
      IsUseNewModule: common.Bool, // #747
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipICND1065RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065.decompiled.cs:514
 */
export const ChipICND1065RGBVExtendProperty: t.Type<
  ChipICND1065RGBVExtendProperty,
  ChipICND1065RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND1065RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065RGBVExtendProperty') }),
  ],
  'ChipICND1065RGBVExtendProperty',
);
export interface ChipICND1065RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipICND1065ExtendProperty;
  GreenProperty?: ChipICND1065ExtendProperty;
  BlueProperty?: ChipICND1065ExtendProperty;
  VRedProperty?: ChipICND1065ExtendProperty;
  RefNumPerVs?: number;
  BeginTime?: number;
  NumToSubFiled?: number;
  SubField?: number;
  ScanType?: ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipICND1065RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipICND1065ExtendPropertyEncoded;
  GreenProperty?: ChipICND1065ExtendPropertyEncoded;
  BlueProperty?: ChipICND1065ExtendPropertyEncoded;
  VRedProperty?: ChipICND1065ExtendPropertyEncoded;
  RefNumPerVs?: number;
  BeginTime?: number;
  NumToSubFiled?: number;
  SubField?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipICND1065RGBVExtendProperty extends ChipICND1065RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1065RGBVExtendProperty';
}
export interface ChipICND1065RGBVExtendPropertyEncoded extends ChipICND1065RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1065RGBVExtendProperty';
}
