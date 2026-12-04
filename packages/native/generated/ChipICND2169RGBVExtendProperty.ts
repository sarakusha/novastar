import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND2169ExtendProperty } from './ChipICND2169ExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND2169RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND2169ExtendProperty, // #5618
      BlueProperty: ChipICND2169ExtendProperty, // #5620
      GreenProperty: ChipICND2169ExtendProperty, // #5622
      VRedProperty: ChipICND2169ExtendProperty, // #5626
      IsUseNewModule: common.Bool, // #5630
      ChipLibVersion: common.UInt8, // #5632
      GclkNum: common.UInt16, // #5634
      RefNumPerVs: common.UInt16, // #5649
      ScanType, // #5664
      GclkFreqP: common.UInt8, // #5683
      GclkFreqM: common.UInt8, // #5698
      GclkFreqN: common.UInt8, // #5713
      InterMode: common.UInt8, // #5728
      InterModeG: common.UInt8, // #5730
      InterModeB: common.UInt8, // #5732
      IsAdvancedMode: common.Bool, // #5734
      GclkNumberEn: common.Bool, // #5746
      FractionalFrequencyProEn: common.Bool, // #5758
      SpecialDataLen: common.Int32, // #5770
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND2169RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2169RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2169.decompiled.cs:5615
 */
export const ChipICND2169RGBVExtendProperty = t.intersection(
  [
    ChipICND2169RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2169RGBVExtendProperty') }),
  ],
  'ChipICND2169RGBVExtendProperty',
);
export interface ChipICND2169RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND2169RGBVExtendProperty
> {
  RedProperty?: ChipICND2169ExtendProperty;
  BlueProperty?: ChipICND2169ExtendProperty;
  GreenProperty?: ChipICND2169ExtendProperty;
  VRedProperty?: ChipICND2169ExtendProperty;
  ScanType?: ScanTypeEnum;
}
