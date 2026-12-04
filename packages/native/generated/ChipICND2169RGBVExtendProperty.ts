import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2169ExtendProperty,
  ChipICND2169ExtendPropertyEncoded,
} from './ChipICND2169ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2169RGBVExtendPropertyBase: t.Type<
  ChipICND2169RGBVExtendPropertyBase,
  ChipICND2169RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND2169ExtendProperty, // #5587
      BlueProperty: ChipICND2169ExtendProperty, // #5589
      GreenProperty: ChipICND2169ExtendProperty, // #5591
      VRedProperty: ChipICND2169ExtendProperty, // #5595
      IsUseNewModule: common.Bool, // #5599
      ChipLibVersion: common.UInt8, // #5601
      GclkNum: common.UInt16, // #5603
      RefNumPerVs: common.UInt16, // #5618
      ScanType, // #5633
      GclkFreqP: common.UInt8, // #5652
      GclkFreqM: common.UInt8, // #5667
      GclkFreqN: common.UInt8, // #5682
      InterMode: common.UInt8, // #5697
      InterModeG: common.UInt8, // #5699
      InterModeB: common.UInt8, // #5701
      IsAdvancedMode: common.Bool, // #5703
      GclkNumberEn: common.Bool, // #5715
      FractionalFrequencyProEn: common.Bool, // #5727
      PointDetectParameter, // #5739
      SpecialDataLen: common.Int32, // #5741
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND2169RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2169RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2169.decompiled.cs:5586
 */
export const ChipICND2169RGBVExtendProperty: t.Type<
  ChipICND2169RGBVExtendProperty,
  ChipICND2169RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2169RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2169RGBVExtendProperty') }),
  ],
  'ChipICND2169RGBVExtendProperty',
);
export interface ChipICND2169RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2169ExtendProperty;
  BlueProperty?: ChipICND2169ExtendProperty;
  GreenProperty?: ChipICND2169ExtendProperty;
  VRedProperty?: ChipICND2169ExtendProperty;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GclkNum?: number;
  RefNumPerVs?: number;
  ScanType?: ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  InterMode?: number;
  InterModeG?: number;
  InterModeB?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  PointDetectParameter?: PointDetectParameter;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2169RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2169ExtendPropertyEncoded;
  BlueProperty?: ChipICND2169ExtendPropertyEncoded;
  GreenProperty?: ChipICND2169ExtendPropertyEncoded;
  VRedProperty?: ChipICND2169ExtendPropertyEncoded;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  GclkNum?: number;
  RefNumPerVs?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  GclkFreqP?: number;
  GclkFreqM?: number;
  GclkFreqN?: number;
  InterMode?: number;
  InterModeG?: number;
  InterModeB?: number;
  IsAdvancedMode?: boolean;
  GclkNumberEn?: boolean;
  FractionalFrequencyProEn?: boolean;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICND2169RGBVExtendProperty extends ChipICND2169RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2169RGBVExtendProperty';
}
export interface ChipICND2169RGBVExtendPropertyEncoded extends ChipICND2169RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2169RGBVExtendProperty';
}
