import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
} from './Chip5152ExtendProperty';
export const ChipSM16017SExtendPropertyBase: t.Type<
  ChipSM16017SExtendPropertyBase,
  ChipSM16017SExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    Chip5152ExtendPropertyBase,
    t.type({
      REliminateAfterLow: common.UInt8_5, // #57968
      GEliminateAfterLow: common.UInt8_5, // #57981
      BEliminateAfterLow: common.UInt8_5, // #58007
      GDimCompensation: common.UInt8_3, // #58020
      BDimCompensation: common.UInt8_3, // #58033
      RLowAshImprovement: common.withDefault(common.UInt8, 6), // #58046
      GLowAshImprovement: common.UInt8_7, // #58059
      BLowAshImprovement: common.UInt8_7, // #58085
      RedRegValueConfigFirst: common.UInt16_41728, // #58098
      GreenRegValueConfigFirst: common.UInt16_44932, // #58111
      BlueRegValueConfigFirst: common.UInt16_44932, // #58124
      VRedRegValueConfigFirst: common.UInt16_41728,
    }),
    t.partial({
      RDimCompensation: common.UInt8, // #58072
      IsAdvancedMode: common.Bool,
    }),
  ],
  'ChipSM16017SExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16017SExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57939
 */
export const ChipSM16017SExtendProperty: t.Type<
  ChipSM16017SExtendProperty,
  ChipSM16017SExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16017SExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16017SExtendProperty') }),
  ],
  'ChipSM16017SExtendProperty',
);
export interface ChipSM16017SExtendPropertyBase extends Chip5152ExtendPropertyBase {
  REliminateAfterLow: number;
  GEliminateAfterLow: number;
  BEliminateAfterLow: number;
  RDimCompensation?: number;
  GDimCompensation: number;
  BDimCompensation: number;
  RLowAshImprovement: number;
  GLowAshImprovement: number;
  BLowAshImprovement: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export interface ChipSM16017SExtendPropertyBaseEncoded extends Chip5152ExtendPropertyBaseEncoded {
  REliminateAfterLow: number;
  GEliminateAfterLow: number;
  BEliminateAfterLow: number;
  RDimCompensation?: number;
  GDimCompensation: number;
  BDimCompensation: number;
  RLowAshImprovement: number;
  GLowAshImprovement: number;
  BLowAshImprovement: number;
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
}
export interface ChipSM16017SExtendProperty extends ChipSM16017SExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16017SExtendProperty';
}
export interface ChipSM16017SExtendPropertyEncoded extends ChipSM16017SExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16017SExtendProperty';
}
