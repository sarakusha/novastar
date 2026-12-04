import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD135AExtendPropertyBase: t.Type<
  ChipCFD135AExtendPropertyBase,
  ChipCFD135AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsUseNewModule: common.Bool, // #2218
      ChipLibVersion: common.UInt8, // #2220
      FirstRegValue: common.UInt16, // #2222
      CurrentGain: common.UInt16, // #2224
      ConstantCurrentPointSetting: common.UInt8, // #2236
      ConstantCurrentLevelSetting: common.UInt8, // #2248
      ResponseSetting: common.Bool, // #2260
      BlankLineStrength: common.UInt8, // #2272
      DoutMode: common.Bool, // #2284
    }),
  ],
  'ChipCFD135AExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD135AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD135A.decompiled.cs:2217
 */
export const ChipCFD135AExtendProperty: t.Type<
  ChipCFD135AExtendProperty,
  ChipCFD135AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD135AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD135AExtendProperty') }),
  ],
  'ChipCFD135AExtendProperty',
);
export interface ChipCFD135AExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  CurrentGain?: number;
  ConstantCurrentPointSetting?: number;
  ConstantCurrentLevelSetting?: number;
  ResponseSetting?: boolean;
  BlankLineStrength?: number;
  DoutMode?: boolean;
}
export interface ChipCFD135AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstRegValue?: number;
  CurrentGain?: number;
  ConstantCurrentPointSetting?: number;
  ConstantCurrentLevelSetting?: number;
  ResponseSetting?: boolean;
  BlankLineStrength?: number;
  DoutMode?: boolean;
}
export interface ChipCFD135AExtendProperty extends ChipCFD135AExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD135AExtendProperty';
}
export interface ChipCFD135AExtendPropertyEncoded extends ChipCFD135AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD135AExtendProperty';
}
