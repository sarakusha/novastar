import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND1065ExtendProperty,
  ChipICND1065ExtendPropertyEncoded,
} from './ChipICND1065ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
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
      RedProperty: ChipICND1065ExtendProperty, // #519
      GreenProperty: ChipICND1065ExtendProperty, // #521
      BlueProperty: ChipICND1065ExtendProperty, // #523
      VRedProperty: ChipICND1065ExtendProperty, // #525
      RefNumPerVs: common.UInt16, // #531
      BeginTime: common.UInt8, // #545
      NumToSubFiled: common.UInt16, // #559
      SubField: common.UInt8, // #574
      ScanType, // #588
      GclkFreqP: common.UInt8, // #606
      GclkFreqM: common.UInt8, // #620
      GclkFreqN: common.UInt8, // #634
      IsAdvancedMode: common.Bool, // #648
      SpecialDataLen: common.Int32, // #664
      SpecialRegisterAddr: common.UInt32, // #666
      IsUseNewModule: common.Bool, // #749
      ChipLibVersion: common.UInt8, // #751
      PointDetectParameter,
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
  PointDetectParameter?: PointDetectParameter;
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
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipICND1065RGBVExtendProperty extends ChipICND1065RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND1065RGBVExtendProperty';
}
export interface ChipICND1065RGBVExtendPropertyEncoded extends ChipICND1065RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND1065RGBVExtendProperty';
}
