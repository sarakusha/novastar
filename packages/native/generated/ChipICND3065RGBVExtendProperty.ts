import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND3065ExtendProperty } from './ChipICND3065ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND3065RGBVExtendPropertyBase = t.intersection(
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
export const ChipICND3065RGBVExtendProperty = t.intersection(
  [
    ChipICND3065RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND3065RGBVExtendProperty') }),
  ],
  'ChipICND3065RGBVExtendProperty',
);
export interface ChipICND3065RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND3065RGBVExtendProperty
> {
  RedProperty?: ChipICND3065ExtendProperty;
  BlueProperty?: ChipICND3065ExtendProperty;
  GreenProperty?: ChipICND3065ExtendProperty;
  VRedProperty?: ChipICND3065ExtendProperty;
  ScanType?: ScanTypeEnum;
}
