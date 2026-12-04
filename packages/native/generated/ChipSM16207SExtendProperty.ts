import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16207SExtendPropertyBase: t.Type<
  ChipSM16207SExtendPropertyBase,
  ChipSM16207SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REliminateAfterLow1: common.UInt8_5, // #61922
      GEliminateAfterLow1: common.UInt8_5, // #61935
      BEliminateAfterLow1: common.UInt8_5, // #61948
      RDimCompensation: common.UInt8_3, // #61961
      GDimCompensation: common.UInt8_3, // #61974
      BDimCompensation: common.UInt8_3, // #62026
      REliminateAfterLow2: common.UInt8_5, // #62039
      GEliminateAfterLow2: common.UInt8_5, // #62052
      BEliminateAfterLow2: common.UInt8_5,
    }),
    t.partial({
      RLowAshImprovement: common.UInt8, // #62000
      GLowAshImprovement: common.UInt8, // #62013
      BLowAshImprovement: common.UInt8, // #62065
      IsAdvancedMode: common.Bool, // #62078
      RedRegValueConfigFirst: common.UInt16, // #62091
      GreenRegValueConfigFirst: common.UInt16, // #62104
      BlueRegValueConfigFirst: common.UInt16, // #62117
      VRedRegValueConfigFirst: common.UInt16,
    }),
  ],
  'ChipSM16207SExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16207SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:61887
 */
export const ChipSM16207SExtendProperty: t.Type<
  ChipSM16207SExtendProperty,
  ChipSM16207SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16207SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16207SExtendProperty') }),
  ],
  'ChipSM16207SExtendProperty',
);
export interface ChipSM16207SExtendPropertyBase extends ChipBaseExtendPropey {
  REliminateAfterLow1: number;
  GEliminateAfterLow1: number;
  BEliminateAfterLow1: number;
  RDimCompensation: number;
  GDimCompensation: number;
  BDimCompensation: number;
  RLowAshImprovement?: number;
  GLowAshImprovement?: number;
  BLowAshImprovement?: number;
  REliminateAfterLow2: number;
  GEliminateAfterLow2: number;
  BEliminateAfterLow2: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSM16207SExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REliminateAfterLow1: number;
  GEliminateAfterLow1: number;
  BEliminateAfterLow1: number;
  RDimCompensation: number;
  GDimCompensation: number;
  BDimCompensation: number;
  RLowAshImprovement?: number;
  GLowAshImprovement?: number;
  BLowAshImprovement?: number;
  REliminateAfterLow2: number;
  GEliminateAfterLow2: number;
  BEliminateAfterLow2: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
}
export interface ChipSM16207SExtendProperty extends ChipSM16207SExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16207SExtendProperty';
}
export interface ChipSM16207SExtendPropertyEncoded extends ChipSM16207SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16207SExtendProperty';
}
