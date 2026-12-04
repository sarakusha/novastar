import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD325AExtendProperty,
  ChipCFD325AExtendPropertyEncoded,
} from './ChipCFD325AExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD325ARGBVExtendPropertyBase: t.Type<
  ChipCFD325ARGBVExtendPropertyBase,
  ChipCFD325ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      LineBlankingBeginTime: common.UInt8_3,
    }),
    t.partial({
      RedProperty: ChipCFD325AExtendProperty, // #2593
      GreenProperty: ChipCFD325AExtendProperty, // #2595
      BlueProperty: ChipCFD325AExtendProperty, // #2597
      VRedProperty: ChipCFD325AExtendProperty, // #2599
      IsOpenLowGrayOptimize: common.Bool, // #2640
      EnGCLKMutiRate: common.Bool, // #2652
      GclkDoubleLine: common.Bool, // #2666
      SubField: common.UInt8, // #2684
      GrayDepth: common.UInt8, // #2705
      DataOutputSetting: common.UInt8, // #2721
      IsAdvancedMode: common.Bool, // #2735
      IsUseNewModule: common.Bool, // #2751
      FirstICDDataOutputSetting: common.UInt8, // #2753
      OpenTestToZero: common.Bool, // #2765
      FirstDataLen: common.Int32, // #2767
      FirstStartIndex: common.Int32, // #2769
      FirstRegisterAddr: common.Int32, // #2771
      SecondDataLen: common.Int32, // #2773
      SecondStartIndex: common.Int32, // #2775
      SecondRegisterAddr: common.Int32, // #2777
      ThirdDataLen: common.Int32, // #2779
      ThirdDataStartIndex: common.Int32, // #2781
      ThirdRegisterAddr: common.Int32, // #2783
      FourthDataLen: common.Int32, // #2785
      FourthStartIndex: common.Int32, // #2787
      FourthRegisterAddr: common.Int32, // #2789
      PointDetectParameter,
    }),
  ],
  'ChipCFD325ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD325ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD325A.decompiled.cs:2588
 */
export const ChipCFD325ARGBVExtendProperty: t.Type<
  ChipCFD325ARGBVExtendProperty,
  ChipCFD325ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD325ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD325ARGBVExtendProperty') }),
  ],
  'ChipCFD325ARGBVExtendProperty',
);
export interface ChipCFD325ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD325AExtendProperty;
  GreenProperty?: ChipCFD325AExtendProperty;
  BlueProperty?: ChipCFD325AExtendProperty;
  VRedProperty?: ChipCFD325AExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  LineBlankingBeginTime: number;
  EnGCLKMutiRate?: boolean;
  GclkDoubleLine?: boolean;
  SubField?: number;
  GrayDepth?: number;
  DataOutputSetting?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  FirstICDDataOutputSetting?: number;
  OpenTestToZero?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipCFD325ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD325AExtendPropertyEncoded;
  GreenProperty?: ChipCFD325AExtendPropertyEncoded;
  BlueProperty?: ChipCFD325AExtendPropertyEncoded;
  VRedProperty?: ChipCFD325AExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  LineBlankingBeginTime: number;
  EnGCLKMutiRate?: boolean;
  GclkDoubleLine?: boolean;
  SubField?: number;
  GrayDepth?: number;
  DataOutputSetting?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  FirstICDDataOutputSetting?: number;
  OpenTestToZero?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipCFD325ARGBVExtendProperty extends ChipCFD325ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD325ARGBVExtendProperty';
}
export interface ChipCFD325ARGBVExtendPropertyEncoded extends ChipCFD325ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD325ARGBVExtendProperty';
}
