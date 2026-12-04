import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCFD325AExtendProperty } from './ChipCFD325AExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipCFD325ARGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      LineBlankingBeginTime: common.UInt8_3,
    }),
    t.partial({
      RedProperty: ChipCFD325AExtendProperty, // #2564
      GreenProperty: ChipCFD325AExtendProperty, // #2566
      BlueProperty: ChipCFD325AExtendProperty, // #2568
      VRedProperty: ChipCFD325AExtendProperty, // #2599
      EnGCLKMutiRate: common.Bool, // #2611
      GclkDoubleLine: common.Bool, // #2625
      SubField: common.UInt8, // #2643
      GrayDepth: common.UInt8, // #2664
      DataOutputSetting: common.UInt8, // #2680
      IsAdvancedMode: common.Bool, // #2694
      IsUseNewModule: common.Bool, // #2710
      FirstICDDataOutputSetting: common.UInt8, // #2712
      FirstDataLen: common.Int32, // #2724
      FirstStartIndex: common.Int32, // #2726
      FirstRegisterAddr: common.Int32, // #2728
      SecondDataLen: common.Int32, // #2730
      SecondStartIndex: common.Int32, // #2732
      SecondRegisterAddr: common.Int32, // #2734
      ThirdDataLen: common.Int32, // #2736
      ThirdDataStartIndex: common.Int32, // #2738
      ThirdRegisterAddr: common.Int32, // #2740
      FourthDataLen: common.Int32, // #2742
      FourthStartIndex: common.Int32, // #2744
      FourthRegisterAddr: common.Int32, // #2746
      PointDetectParameter,
    }),
  ],
  'ChipCFD325ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD325ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD325A.decompiled.cs:2557
 */
export const ChipCFD325ARGBVExtendProperty = t.intersection(
  [
    ChipCFD325ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD325ARGBVExtendProperty') }),
  ],
  'ChipCFD325ARGBVExtendProperty',
);
export interface ChipCFD325ARGBVExtendProperty extends t.TypeOf<
  typeof ChipCFD325ARGBVExtendProperty
> {
  RedProperty?: ChipCFD325AExtendProperty;
  GreenProperty?: ChipCFD325AExtendProperty;
  BlueProperty?: ChipCFD325AExtendProperty;
  VRedProperty?: ChipCFD325AExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
