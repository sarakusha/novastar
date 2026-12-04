import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16380ExtendPropertyBase: t.Type<
  ChipSM16380ExtendPropertyBase,
  ChipSM16380ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      FirstRegValue: common.UInt16, // #1005
      SecondRegValue: common.UInt16, // #1007
      ShadowEliminationLevel: common.UInt8, // #1009
      ShadowEliminationTime: common.UInt8, // #1021
      ShadowEliminationEnable: common.Bool, // #1033
      FirstLineDarkCompensationLevel: common.UInt8, // #1045
      LowGrayCompsention: common.UInt8, // #1057
      CrossEliminationLevel: common.UInt8, // #1069
      GrayScaleUniformity: common.UInt8, // #1081
      CouplingOptimization: common.Int32, // #1093
      EnergySavingMode: common.UInt8, // #1105
      EnergySavingEnable: common.Bool,
    }),
  ],
  'ChipSM16380ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380.decompiled.cs:1000
 */
export const ChipSM16380ExtendProperty: t.Type<
  ChipSM16380ExtendProperty,
  ChipSM16380ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16380ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16380ExtendProperty') }),
  ],
  'ChipSM16380ExtendProperty',
);
export interface ChipSM16380ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEliminationEnable?: boolean;
  FirstLineDarkCompensationLevel?: number;
  LowGrayCompsention?: number;
  CrossEliminationLevel?: number;
  GrayScaleUniformity?: number;
  CouplingOptimization?: number;
  EnergySavingMode?: number;
  EnergySavingEnable?: boolean;
}
export interface ChipSM16380ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  FirstRegValue?: number;
  SecondRegValue?: number;
  ShadowEliminationLevel?: number;
  ShadowEliminationTime?: number;
  ShadowEliminationEnable?: boolean;
  FirstLineDarkCompensationLevel?: number;
  LowGrayCompsention?: number;
  CrossEliminationLevel?: number;
  GrayScaleUniformity?: number;
  CouplingOptimization?: number;
  EnergySavingMode?: number;
  EnergySavingEnable?: boolean;
}
export interface ChipSM16380ExtendProperty extends ChipSM16380ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16380ExtendProperty';
}
export interface ChipSM16380ExtendPropertyEncoded extends ChipSM16380ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16380ExtendProperty';
}
