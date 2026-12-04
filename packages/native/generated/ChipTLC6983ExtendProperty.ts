import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipTLC6983ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RegisterArray: new common.BufferFromBase64(
        'RegisterArray',
        96 /* NumericLiteralExpression */,
      ), // #2699
      RegArrayUI: new common.BufferFromBase64('RegArrayUI', 96 /* NumericLiteralExpression */), // #2701
      IsUseNewModule: common.Bool, // #2703
      ChipLibVersion: common.UInt8, // #2705
      IsPowerSavingMode1: common.Bool, // #2707
      PowerSavingMode2: common.UInt8, // #2719
      IsBadPoints: common.Bool, // #2731
      RLowGrayGradientAdj: common.UInt8, // #2743
      GLowGrayGradientAdj: common.UInt8, // #2755
      BLowGrayGradientAdj: common.UInt8, // #2768
      RLowGrayBrightCompensation: common.UInt8, // #2781
      GLowGrayBrightCompensation: common.UInt8, // #2793
      BLowGrayBrightCompensation: common.UInt8, // #2806
      BlackFieldRegulation: common.UInt8, // #2818
      RCouplingParameterAdj1: common.UInt8, // #2830
      GCouplingParameterAdj1: common.UInt8, // #2842
      BCouplingParameterAdj1: common.UInt8, // #2854
      RCouplingParameterAdj2: common.UInt8, // #2866
      GCouplingParameterAdj2: common.UInt8, // #2878
      BCouplingParameterAdj2: common.UInt8, // #2890
      IsRCouplingParameterAdj2: common.Bool, // #2902
      IsGCouplingParameterAdj2: common.Bool, // #2914
      IsBCouplingParameterAdj2: common.Bool, // #2926
      RLowAshColorCastCompensation: common.UInt8, // #2938
      GLowAshColorCastCompensation: common.UInt8, // #2950
      BLowAshColorCastCompensation: common.UInt8, // #2962
      Is256FrameRateMode: common.Bool, // #2974
      RGain: common.UInt8, // #2986
      GGain: common.UInt8, // #2998
      BGain: common.UInt8, // #3010
      GlobalGain: common.UInt8, // #3022
      ShortDetectionLevel: common.UInt8, // #3034
      MaxCurrentValue: common.UInt8, // #3046
      RSlowlyOpen: common.UInt8, // #3058
      GSlowlyOpen: common.UInt8, // #3070
      BSlowlyOpen: common.UInt8, // #3082
      RQuickTurnOff: common.UInt8, // #3094
      GQuickTurnOff: common.UInt8, // #3106
      BQuickTurnOff: common.UInt8, // #3118
      FirstLineDarkAdj: common.UInt8, // #3130
      IsCouplingParameterAdj3: common.Bool, // #3142
      CouplingParameterAdj4: common.UInt8, // #3154
      IsCouplingParameterAdj4: common.Bool, // #3166
    }),
  ],
  'ChipTLC6983ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC6983ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTLC6983.decompiled.cs:2696
 */
export const ChipTLC6983ExtendProperty = t.intersection(
  [
    ChipTLC6983ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC6983ExtendProperty') }),
  ],
  'ChipTLC6983ExtendProperty',
);
export interface ChipTLC6983ExtendProperty extends t.TypeOf<typeof ChipTLC6983ExtendProperty> {}
