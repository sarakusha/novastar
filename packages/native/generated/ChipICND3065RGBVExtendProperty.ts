import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND3065ExtendProperty,
  ChipICND3065ExtendPropertyEncoded,
} from './ChipICND3065ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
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
      RedProperty: ChipICND3065ExtendProperty, // #4859
      BlueProperty: ChipICND3065ExtendProperty, // #4861
      GreenProperty: ChipICND3065ExtendProperty, // #4863
      VRedProperty: ChipICND3065ExtendProperty, // #4865
      IsUseNewModule: common.Bool, // #4869
      ChipLibVersion: common.UInt8, // #4871
      RefNumPerVs: common.UInt16, // #4873
      ScanType, // #4888
      GclkFreqP: common.UInt8, // #4907
      GclkFreqM: common.UInt8, // #4922
      GclkFreqN: common.UInt8, // #4937
      IsAdvancedMode: common.Bool, // #4952
      GclkNumberEn: common.Bool, // #4964
      FractionalFrequencyProEn: common.Bool, // #4976
      BadPointEnhanceModeEn: common.Bool, // #4988
      BadPointEnhanceMode: common.UInt8, // #5000
      SpecialDataLen: common.Int32, // #5012
      SpecialRegisterAddr: common.UInt32, // #5014
      PointDetectParameter, // #5084
    }),
  ],
  'ChipICND3065RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND3065RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND3065.decompiled.cs:4858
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
  PointDetectParameter?: PointDetectParameter;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipICND3065RGBVExtendProperty extends ChipICND3065RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND3065RGBVExtendProperty';
}
export interface ChipICND3065RGBVExtendPropertyEncoded extends ChipICND3065RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND3065RGBVExtendProperty';
}
