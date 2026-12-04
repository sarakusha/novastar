import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipTLC6983ExtendPropertyBase: t.Type<
  ChipTLC6983ExtendPropertyBase,
  ChipTLC6983ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTLC6983.decompiled.cs:2698
 */
export const ChipTLC6983ExtendProperty: t.Type<
  ChipTLC6983ExtendProperty,
  ChipTLC6983ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipTLC6983ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipTLC6983ExtendProperty') }),
  ],
  'ChipTLC6983ExtendProperty',
);
export interface ChipTLC6983ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray?: Uint8Array;
  RegArrayUI?: Uint8Array;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsPowerSavingMode1?: boolean;
  PowerSavingMode2?: number;
  IsBadPoints?: boolean;
  RLowGrayGradientAdj?: number;
  GLowGrayGradientAdj?: number;
  BLowGrayGradientAdj?: number;
  RLowGrayBrightCompensation?: number;
  GLowGrayBrightCompensation?: number;
  BLowGrayBrightCompensation?: number;
  BlackFieldRegulation?: number;
  RCouplingParameterAdj1?: number;
  GCouplingParameterAdj1?: number;
  BCouplingParameterAdj1?: number;
  RCouplingParameterAdj2?: number;
  GCouplingParameterAdj2?: number;
  BCouplingParameterAdj2?: number;
  IsRCouplingParameterAdj2?: boolean;
  IsGCouplingParameterAdj2?: boolean;
  IsBCouplingParameterAdj2?: boolean;
  RLowAshColorCastCompensation?: number;
  GLowAshColorCastCompensation?: number;
  BLowAshColorCastCompensation?: number;
  Is256FrameRateMode?: boolean;
  RGain?: number;
  GGain?: number;
  BGain?: number;
  GlobalGain?: number;
  ShortDetectionLevel?: number;
  MaxCurrentValue?: number;
  RSlowlyOpen?: number;
  GSlowlyOpen?: number;
  BSlowlyOpen?: number;
  RQuickTurnOff?: number;
  GQuickTurnOff?: number;
  BQuickTurnOff?: number;
  FirstLineDarkAdj?: number;
  IsCouplingParameterAdj3?: boolean;
  CouplingParameterAdj4?: number;
  IsCouplingParameterAdj4?: boolean;
}
export interface ChipTLC6983ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray?: string;
  RegArrayUI?: string;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsPowerSavingMode1?: boolean;
  PowerSavingMode2?: number;
  IsBadPoints?: boolean;
  RLowGrayGradientAdj?: number;
  GLowGrayGradientAdj?: number;
  BLowGrayGradientAdj?: number;
  RLowGrayBrightCompensation?: number;
  GLowGrayBrightCompensation?: number;
  BLowGrayBrightCompensation?: number;
  BlackFieldRegulation?: number;
  RCouplingParameterAdj1?: number;
  GCouplingParameterAdj1?: number;
  BCouplingParameterAdj1?: number;
  RCouplingParameterAdj2?: number;
  GCouplingParameterAdj2?: number;
  BCouplingParameterAdj2?: number;
  IsRCouplingParameterAdj2?: boolean;
  IsGCouplingParameterAdj2?: boolean;
  IsBCouplingParameterAdj2?: boolean;
  RLowAshColorCastCompensation?: number;
  GLowAshColorCastCompensation?: number;
  BLowAshColorCastCompensation?: number;
  Is256FrameRateMode?: boolean;
  RGain?: number;
  GGain?: number;
  BGain?: number;
  GlobalGain?: number;
  ShortDetectionLevel?: number;
  MaxCurrentValue?: number;
  RSlowlyOpen?: number;
  GSlowlyOpen?: number;
  BSlowlyOpen?: number;
  RQuickTurnOff?: number;
  GQuickTurnOff?: number;
  BQuickTurnOff?: number;
  FirstLineDarkAdj?: number;
  IsCouplingParameterAdj3?: boolean;
  CouplingParameterAdj4?: number;
  IsCouplingParameterAdj4?: boolean;
}
export interface ChipTLC6983ExtendProperty extends ChipTLC6983ExtendPropertyBase {
  '@_xsi:type'?: 'ChipTLC6983ExtendProperty';
}
export interface ChipTLC6983ExtendPropertyEncoded extends ChipTLC6983ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipTLC6983ExtendProperty';
}
