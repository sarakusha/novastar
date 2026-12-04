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
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND1065LExtendProperty, // #678
      GreenProperty: ChipICND1065LExtendProperty, // #680
      BlueProperty: ChipICND1065LExtendProperty, // #682
      VRedProperty: ChipICND1065LExtendProperty, // #684
      RefNumPerVs: common.UInt16, // #686
      SubField: common.UInt8, // #700
      InsertFrameMode: common.Bool, // #714
      ManualSettings: common.Bool, // #728
      LowGrayHighRefMode: common.Bool, // #740
      CustomSubField: common.UInt8, // #754
      ScanType, // #766
      GclkPLL: common.UInt8, // #790
      GclkFreqP: common.UInt8, // #806
      GclkFreqM: common.UInt8, // #822
      IsAdvancedMode: common.Bool, // #838
      SpecialDataLen: common.Int32, // #850
      SpecialRegisterAddr: common.UInt32, // #852
      BadPixivRedGain: common.Int32, // #854
      BadPixivGreenGain: common.Int32, // #866
      BadPointEn_1: common.Int32, // #878
      BadPixivBlueGain: common.Int32, // #890
      IsUseNewModule: common.Bool, // #973
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipICND1065LRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065LRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065L.decompiled.cs:673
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
  RedProperty?: ChipICND1065LExtendProperty;
  GreenProperty?: ChipICND1065LExtendProperty;
  BlueProperty?: ChipICND1065LExtendProperty;
  VRedProperty?: ChipICND1065LExtendProperty;
  RefNumPerVs?: number;
  SubField?: number;
  InsertFrameMode?: boolean;
  ManualSettings?: boolean;
  LowGrayHighRefMode?: boolean;
  CustomSubField?: number;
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
}
export interface ChipICND1065LRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipICND1065LExtendPropertyEncoded;
  GreenProperty?: ChipICND1065LExtendPropertyEncoded;
  BlueProperty?: ChipICND1065LExtendPropertyEncoded;
  VRedProperty?: ChipICND1065LExtendPropertyEncoded;
  RefNumPerVs?: number;
  SubField?: number;
  InsertFrameMode?: boolean;
  ManualSettings?: boolean;
  LowGrayHighRefMode?: boolean;
  CustomSubField?: number;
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
}
export interface ChipICND1065LRGBVExtendProperty extends ChipICND1065LRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1065LRGBVExtendProperty';
}
export interface ChipICND1065LRGBVExtendPropertyEncoded extends ChipICND1065LRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1065LRGBVExtendProperty';
}
