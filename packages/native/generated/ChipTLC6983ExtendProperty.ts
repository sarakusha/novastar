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
      ), // #2714
      RegArrayUI: new common.BufferFromBase64('RegArrayUI', 96 /* NumericLiteralExpression */), // #2716
      IsUseNewModule: common.Bool, // #2718
      ChipLibVersion: common.UInt8, // #2720
      IsPowerSavingMode1: common.Bool, // #2722
      PowerSavingMode2: common.UInt8, // #2734
      IsBadPoints: common.Bool, // #2746
      RLowGrayGradientAdj: common.UInt8, // #2758
      GLowGrayGradientAdj: common.UInt8, // #2770
      BLowGrayGradientAdj: common.UInt8, // #2783
      RLowGrayBrightCompensation: common.UInt8, // #2796
      GLowGrayBrightCompensation: common.UInt8, // #2808
      BLowGrayBrightCompensation: common.UInt8, // #2821
      BlackFieldRegulation: common.UInt8, // #2833
      RCouplingParameterAdj1: common.UInt8, // #2845
      GCouplingParameterAdj1: common.UInt8, // #2857
      BCouplingParameterAdj1: common.UInt8, // #2869
      RCouplingParameterAdj2: common.UInt8, // #2881
      GCouplingParameterAdj2: common.UInt8, // #2893
      BCouplingParameterAdj2: common.UInt8, // #2905
      IsRCouplingParameterAdj2: common.Bool, // #2917
      IsGCouplingParameterAdj2: common.Bool, // #2929
      IsBCouplingParameterAdj2: common.Bool, // #2941
      RLowAshColorCastCompensation: common.UInt8, // #2953
      GLowAshColorCastCompensation: common.UInt8, // #2965
      BLowAshColorCastCompensation: common.UInt8, // #2977
      Is256FrameRateMode: common.Bool, // #2989
      RGain: common.UInt8, // #3001
      GGain: common.UInt8, // #3013
      BGain: common.UInt8, // #3025
      GlobalGain: common.UInt8, // #3037
      ShortDetectionLevel: common.UInt8, // #3049
      MaxCurrentValue: common.UInt8, // #3061
      RSlowlyOpen: common.UInt8, // #3073
      GSlowlyOpen: common.UInt8, // #3085
      BSlowlyOpen: common.UInt8, // #3097
      RQuickTurnOff: common.UInt8, // #3109
      GQuickTurnOff: common.UInt8, // #3121
      BQuickTurnOff: common.UInt8, // #3133
      FirstLineDarkAdj: common.UInt8, // #3145
      IsCouplingParameterAdj3: common.Bool, // #3157
      CouplingParameterAdj4: common.UInt8, // #3169
      IsCouplingParameterAdj4: common.Bool, // #3181
    }),
  ],
  'ChipTLC6983ExtendPropertyBase',
);
/**
 * Codec for {@link ChipTLC6983ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipTLC6983.decompiled.cs:2713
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
