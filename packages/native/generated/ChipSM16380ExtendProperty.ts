import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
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
      FirstRegValue: common.UInt16, // #1004
      SecondRegValue: common.UInt16, // #1006
      ShadowEliminationLevel: common.UInt8, // #1008
      ShadowEliminationTime: common.UInt8, // #1020
      ShadowEliminationEnable: common.Bool, // #1032
      FirstLineDarkCompensationLevel: common.UInt8, // #1044
      LowGrayCompsention: common.UInt8, // #1056
      CrossEliminationLevel: common.UInt8, // #1068
      GrayScaleUniformity: common.UInt8, // #1080
      CouplingOptimization: common.Int32, // #1092
      EnergySavingMode: common.UInt8, // #1104
      EnergySavingEnable: common.Bool,
    }),
  ],
  'ChipSM16380ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380.decompiled.cs:998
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
export type ChipSM16380ExtendPropertyBaseEncoded = ChipSM16380ExtendPropertyBase;
export interface ChipSM16380ExtendProperty extends ChipSM16380ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16380ExtendProperty';
}
export type ChipSM16380ExtendPropertyEncoded = ChipSM16380ExtendProperty;
