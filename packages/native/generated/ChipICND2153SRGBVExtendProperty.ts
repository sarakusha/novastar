import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2153SExtendProperty,
  ChipICND2153SExtendPropertyEncoded,
} from './ChipICND2153SExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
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
      RedProperty: ChipICND2153SExtendProperty, // #943
      GreenProperty: ChipICND2153SExtendProperty, // #945
      BlueProperty: ChipICND2153SExtendProperty, // #947
      VRedProperty: ChipICND2153SExtendProperty, // #949
      RefNumPerVs: common.UInt16, // #955
      SubField: common.UInt8, // #969
      InsertFrameMode: common.Bool, // #983
      InsertFrameModeNew: common.UInt8, // #997
      ManualSettings: common.Bool, // #1011
      FrequencyEnhancement: common.Bool, // #1023
      CustomSubField: common.UInt8, // #1035
      ScanType, // #1047
      GclkFreqP: common.UInt8, // #1071
      GclkFreqM: common.UInt8, // #1087
      GclkFreqN: common.UInt8, // #1103
      IsAdvancedMode: common.Bool, // #1117
      SpecialDataLen: common.Int32, // #1129
      SpecialRegisterAddr: common.UInt32, // #1131
      PointDetectParameter, // #1214
      IsUseNewModule: common.Bool, // #1216
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipICND2153SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2153SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2153S.decompiled.cs:940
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
  InsertFrameModeNew?: number;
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
  PointDetectParameter?: PointDetectParameter;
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
  InsertFrameModeNew?: number;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
}
export interface ChipICND2153SRGBVExtendProperty extends ChipICND2153SRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2153SRGBVExtendProperty';
}
export interface ChipICND2153SRGBVExtendPropertyEncoded extends ChipICND2153SRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2153SRGBVExtendProperty';
}
