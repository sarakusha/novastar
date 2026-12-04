import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND2165ExtendProperty } from './ChipICND2165ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND2165RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND2165ExtendProperty, // #5415
      BlueProperty: ChipICND2165ExtendProperty, // #5417
      GreenProperty: ChipICND2165ExtendProperty, // #5419
      VRedProperty: ChipICND2165ExtendProperty, // #5425
      IsUseNewModule: common.Bool, // #5429
      ChipLibVersion: common.UInt8, // #5431
      LowGrayColorCompensationMaxValue: common.UInt8, // #5433
      CouplingOptimizationEnhance: common.Bool, // #5445
      GradientOptimization: common.Bool, // #5459
      GclkNum: common.UInt16, // #5473
      RefNumPerVs: common.UInt16, // #5488
      ScanType, // #5503
      GclkFreqP: common.UInt8, // #5522
      GclkFreqM: common.UInt8, // #5537
      GclkFreqN: common.UInt8, // #5552
      IsAdvancedMode: common.Bool, // #5567
      GclkNumberEn: common.Bool, // #5583
      FractionalFrequencyProEn: common.Bool, // #5599
      SpecialDataLen: common.Int32, // #5615
      SpecialRegisterAddr: common.UInt32, // #5617
      PointDetectParameter, // #5687
      ChipMemberIndex: common.Int32,
    }),
  ],
  'ChipICND2165RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2165RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2165.decompiled.cs:5412
 */
export const ChipICND2165RGBVExtendProperty = t.intersection(
  [
    ChipICND2165RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2165RGBVExtendProperty') }),
  ],
  'ChipICND2165RGBVExtendProperty',
);
export interface ChipICND2165RGBVExtendProperty extends t.TypeOf<
  typeof ChipICND2165RGBVExtendProperty
> {
  RedProperty?: ChipICND2165ExtendProperty;
  BlueProperty?: ChipICND2165ExtendProperty;
  GreenProperty?: ChipICND2165ExtendProperty;
  VRedProperty?: ChipICND2165ExtendProperty;
  ScanType?: ScanTypeEnum;
  PointDetectParameter?: PointDetectParameter;
}
