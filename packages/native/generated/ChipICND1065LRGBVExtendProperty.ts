import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND1065LExtendProperty,
  ChipICND1065LExtendPropertyEncoded,
} from './ChipICND1065LExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND1065LRGBVExtendPropertyBase: t.Type<
  ChipICND1065LRGBVExtendPropertyBase,
  ChipICND1065LRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48, // #685
      BADPOINT_REG_LENGTH: common.Int32_8,
    }),
    t.partial({
      RedProperty: ChipICND1065LExtendProperty, // #691
      GreenProperty: ChipICND1065LExtendProperty, // #693
      BlueProperty: ChipICND1065LExtendProperty, // #695
      VRedProperty: ChipICND1065LExtendProperty, // #697
      RefNumPerVs: common.UInt16, // #699
      SubField: common.UInt8, // #713
      InsertFrameMode: common.Bool, // #727
      ManualSettings: common.Bool, // #741
      LowGrayHighRefMode: common.Bool, // #753
      ScanType, // #767
      GclkPLL: common.UInt8, // #791
      GclkFreqP: common.UInt8, // #807
      GclkFreqM: common.UInt8, // #823
      IsAdvancedMode: common.Bool, // #839
      SpecialDataLen: common.Int32, // #851
      SpecialRegisterAddr: common.UInt32, // #853
      BadPixivRedGain: common.Int32, // #855
      BadPixivGreenGain: common.Int32, // #867
      BadPointEn_1: common.Int32, // #879
      BadPixivBlueGain: common.Int32, // #891
      IsUseNewModule: common.Bool, // #974
      ChipLibVersion: common.UInt8, // #976
      CustomSubField: common.UInt8,
    }),
  ],
  'ChipICND1065LRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065LRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065L.decompiled.cs:684
 */
export const ChipICND1065LRGBVExtendProperty: t.Type<
  ChipICND1065LRGBVExtendProperty,
  ChipICND1065LRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND1065LRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065LRGBVExtendProperty') }),
  ],
  'ChipICND1065LRGBVExtendProperty',
);
export interface ChipICND1065LRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  BADPOINT_REG_LENGTH: number;
  RedProperty?: ChipICND1065LExtendProperty;
  GreenProperty?: ChipICND1065LExtendProperty;
  BlueProperty?: ChipICND1065LExtendProperty;
  VRedProperty?: ChipICND1065LExtendProperty;
  RefNumPerVs?: number;
  SubField?: number;
  InsertFrameMode?: boolean;
  ManualSettings?: boolean;
  LowGrayHighRefMode?: boolean;
  ScanType?: ScanTypeEnum;
  GclkPLL?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BadPixivRedGain?: number;
  BadPixivGreenGain?: number;
  BadPointEn_1?: number;
  BadPixivBlueGain?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  CustomSubField?: number;
}
export interface ChipICND1065LRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  BADPOINT_REG_LENGTH: number;
  RedProperty?: ChipICND1065LExtendPropertyEncoded;
  GreenProperty?: ChipICND1065LExtendPropertyEncoded;
  BlueProperty?: ChipICND1065LExtendPropertyEncoded;
  VRedProperty?: ChipICND1065LExtendPropertyEncoded;
  RefNumPerVs?: number;
  SubField?: number;
  InsertFrameMode?: boolean;
  ManualSettings?: boolean;
  LowGrayHighRefMode?: boolean;
  ScanType?: keyof typeof ScanTypeEnum;
  GclkPLL?: number;
  GclkFreqP?: number;
  GclkFreqM?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  BadPixivRedGain?: number;
  BadPixivGreenGain?: number;
  BadPointEn_1?: number;
  BadPixivBlueGain?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  CustomSubField?: number;
}
export interface ChipICND1065LRGBVExtendProperty extends ChipICND1065LRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1065LRGBVExtendProperty';
}
export interface ChipICND1065LRGBVExtendPropertyEncoded extends ChipICND1065LRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1065LRGBVExtendProperty';
}
