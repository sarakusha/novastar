import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2153SExtendProperty,
  ChipICND2153SExtendPropertyEncoded,
} from './ChipICND2153SExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2153SRGBVExtendPropertyBase: t.Type<
  ChipICND2153SRGBVExtendPropertyBase,
  ChipICND2153SRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND2153SExtendProperty, // #941
      GreenProperty: ChipICND2153SExtendProperty, // #943
      BlueProperty: ChipICND2153SExtendProperty, // #945
      VRedProperty: ChipICND2153SExtendProperty, // #947
      RefNumPerVs: common.UInt16, // #953
      SubField: common.UInt8, // #967
      InsertFrameMode: common.Bool, // #981
      ManualSettings: common.Bool, // #995
      FrequencyEnhancement: common.Bool, // #1007
      CustomSubField: common.UInt8, // #1019
      ScanType, // #1031
      GclkFreqP: common.UInt8, // #1055
      GclkFreqM: common.UInt8, // #1071
      GclkFreqN: common.UInt8, // #1087
      IsAdvancedMode: common.Bool, // #1101
      SpecialDataLen: common.Int32, // #1113
      SpecialRegisterAddr: common.UInt32, // #1115
      IsUseNewModule: common.Bool, // #1198
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipICND2153SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2153SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2153S.decompiled.cs:938
 */
export const ChipICND2153SRGBVExtendProperty: t.Type<
  ChipICND2153SRGBVExtendProperty,
  ChipICND2153SRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2153SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2153SRGBVExtendProperty') }),
  ],
  'ChipICND2153SRGBVExtendProperty',
);
export interface ChipICND2153SRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipICND2153SExtendProperty;
  GreenProperty?: ChipICND2153SExtendProperty;
  BlueProperty?: ChipICND2153SExtendProperty;
  VRedProperty?: ChipICND2153SExtendProperty;
  RefNumPerVs?: number;
  SubField?: number;
  InsertFrameMode?: boolean;
  ManualSettings?: boolean;
  FrequencyEnhancement?: boolean;
  CustomSubField?: number;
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
export interface ChipICND2153SRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipICND2153SExtendPropertyEncoded;
  GreenProperty?: ChipICND2153SExtendPropertyEncoded;
  BlueProperty?: ChipICND2153SExtendPropertyEncoded;
  VRedProperty?: ChipICND2153SExtendPropertyEncoded;
  RefNumPerVs?: number;
  SubField?: number;
  InsertFrameMode?: boolean;
  ManualSettings?: boolean;
  FrequencyEnhancement?: boolean;
  CustomSubField?: number;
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
export interface ChipICND2153SRGBVExtendProperty extends ChipICND2153SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2153SRGBVExtendProperty';
}
export interface ChipICND2153SRGBVExtendPropertyEncoded extends ChipICND2153SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2153SRGBVExtendProperty';
}
