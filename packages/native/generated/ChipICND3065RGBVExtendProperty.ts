import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND3065ExtendProperty,
  ChipICND3065ExtendPropertyEncoded,
} from './ChipICND3065ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND3065RGBVExtendPropertyBase: t.Type<
  ChipICND3065RGBVExtendPropertyBase,
  ChipICND3065RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND3065ExtendProperty, // #4860
      BlueProperty: ChipICND3065ExtendProperty, // #4862
      GreenProperty: ChipICND3065ExtendProperty, // #4864
      VRedProperty: ChipICND3065ExtendProperty, // #4866
      IsUseNewModule: common.Bool, // #4870
      ChipLibVersion: common.UInt8, // #4872
      RefNumPerVs: common.UInt16, // #4874
      ScanType, // #4889
      GclkFreqP: common.UInt8, // #4908
      GclkFreqM: common.UInt8, // #4923
      GclkFreqN: common.UInt8, // #4938
      IsAdvancedMode: common.Bool, // #4953
      GclkNumberEn: common.Bool, // #4965
      FractionalFrequencyProEn: common.Bool, // #4977
      BadPointEnhanceModeEn: common.Bool, // #4989
      BadPointEnhanceMode: common.UInt8, // #5001
      SpecialDataLen: common.Int32, // #5013
      SpecialRegisterAddr: common.UInt32, // #5015
    }),
  ],
  'ChipICND3065RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3065RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3065.decompiled.cs:4857
 */
export const ChipICND3065RGBVExtendProperty: t.Type<
  ChipICND3065RGBVExtendProperty,
  ChipICND3065RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND3065RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3065RGBVExtendProperty') }),
  ],
  'ChipICND3065RGBVExtendProperty',
);
export interface ChipICND3065RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND3065ExtendProperty;
  BlueProperty?: ChipICND3065ExtendProperty;
  GreenProperty?: ChipICND3065ExtendProperty;
  VRedProperty?: ChipICND3065ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  ScanType?: ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  BadPointEnhanceModeEn?: boolean;
  BadPointEnhanceMode?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND3065RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND3065ExtendPropertyEncoded;
  BlueProperty?: ChipICND3065ExtendPropertyEncoded;
  GreenProperty?: ChipICND3065ExtendPropertyEncoded;
  VRedProperty?: ChipICND3065ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  BadPointEnhanceModeEn?: boolean;
  BadPointEnhanceMode?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND3065RGBVExtendProperty extends ChipICND3065RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND3065RGBVExtendProperty';
}
export interface ChipICND3065RGBVExtendPropertyEncoded extends ChipICND3065RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND3065RGBVExtendProperty';
}
