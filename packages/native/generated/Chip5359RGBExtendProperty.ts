import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5359ExtendProperty, Chip5359ExtendPropertyEncoded } from './Chip5359ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5359RGBExtendPropertyBase: t.Type<
  Chip5359RGBExtendPropertyBase,
  Chip5359RGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      Global1_Register1: common.withDefault(common.UInt16, 16448), // #49994
      Global1_Register2: common.withDefault(common.UInt16, 8252), // #50007
      Global1_Register3: common.withDefault(common.UInt16, 3132), // #50033
      Global2_Register2: common.UInt16_4096, // #50046
      Global2_Register3: common.withDefault(common.UInt16, 16319), // #50098
      R1_Register1: common.UInt16_16384, // #50137
      G1_Register1: common.UInt16_16384, // #50176
      B1_Register1: common.UInt16_16384, // #50215
      R2_Register1: common.UInt16_508, // #50241
      R2_Register3: common.UInt16_15872, // #50254
      G2_Register1: common.UInt16_508, // #50280
      G2_Register3: common.UInt16_15872, // #50293
      B2_Register1: common.UInt16_508, // #50319
      B2_Register3: common.UInt16_15872, // #50396
      IsAmplifyCurrent: common.Bool_true, // #50422
      M: common.withDefault(common.Int32, 127), // #50435
      N: common.Int32_15, // #50448
      Dvi: common.Int32_3, // #50474
      ExcessiveTime: common.Int32_60,
    }),
    t.partial({
      RextendProperty: Chip5359ExtendProperty, // #49945
      GextendProperty: Chip5359ExtendProperty, // #49947
      BextendProperty: Chip5359ExtendProperty, // #49949
      IsAdvancedMode: common.Bool, // #50020
      Global2_Register1: common.UInt16, // #50059
      Global3_Register1: common.UInt16, // #50072
      Global3_Register2: common.UInt16, // #50085
      Global3_Register3: common.UInt16, // #50111
      R1_Register2: common.UInt16, // #50124
      R1_Register3: common.UInt16, // #50150
      G1_Register2: common.UInt16, // #50163
      G1_Register3: common.UInt16, // #50189
      B1_Register2: common.UInt16, // #50202
      B1_Register3: common.UInt16, // #50228
      R2_Register2: common.UInt16, // #50267
      G2_Register2: common.UInt16, // #50306
      B2_Register2: common.UInt16, // #50332
      IstwoWayTransmission: common.Bool, // #50345
      IsGhostRemovalEnhance: common.Bool, // #50358
      IsSavePower: common.Bool, // #50371
      IsSavePowerPlus: common.Bool, // #50384
      FineGrade: common.Int32, // #50409
      GlobalGain: common.Int32, // #50461
      Gclk: common.Int32, // #50487
      EnDoubleRefresh: common.Bool, // #50500
      IsDoublePower: common.Bool, // #50513
      RowChangePoint5359: common.UInt16,
    }),
  ],
  'Chip5359RGBExtendPropertyBase',
);
/**
 * Codec for {@link Chip5359RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:49888
 */
export const Chip5359RGBExtendProperty: t.Type<
  Chip5359RGBExtendProperty,
  Chip5359RGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    Chip5359RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5359RGBExtendProperty') }),
  ],
  'Chip5359RGBExtendProperty',
);
export interface Chip5359RGBExtendPropertyBase extends ChipBaseExtendPropey {
  RextendProperty?: Chip5359ExtendProperty;
  GextendProperty?: Chip5359ExtendProperty;
  BextendProperty?: Chip5359ExtendProperty;
  IsAdvancedMode?: boolean;
  Global1_Register1: number;
  Global1_Register2: number;
  Global1_Register3: number;
  Global2_Register1?: number;
  Global2_Register2: number;
  Global2_Register3: number;
  Global3_Register1?: number;
  Global3_Register2?: number;
  Global3_Register3?: number;
  R1_Register1: number;
  R1_Register2?: number;
  R1_Register3?: number;
  G1_Register1: number;
  G1_Register2?: number;
  G1_Register3?: number;
  B1_Register1: number;
  B1_Register2?: number;
  B1_Register3?: number;
  R2_Register1: number;
  R2_Register2?: number;
  R2_Register3: number;
  G2_Register1: number;
  G2_Register2?: number;
  G2_Register3: number;
  B2_Register1: number;
  B2_Register2?: number;
  B2_Register3: number;
  IstwoWayTransmission?: boolean;
  IsGhostRemovalEnhance?: boolean;
  IsSavePower?: boolean;
  IsSavePowerPlus?: boolean;
  FineGrade?: number;
  IsAmplifyCurrent: boolean;
  GlobalGain?: number;
  M: number;
  N: number;
  Dvi: number;
  Gclk?: number;
  ExcessiveTime: number;
  EnDoubleRefresh?: boolean;
  IsDoublePower?: boolean;
  RowChangePoint5359?: number;
}
export interface Chip5359RGBExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RextendProperty?: Chip5359ExtendPropertyEncoded;
  GextendProperty?: Chip5359ExtendPropertyEncoded;
  BextendProperty?: Chip5359ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  Global1_Register1: number;
  Global1_Register2: number;
  Global1_Register3: number;
  Global2_Register1?: number;
  Global2_Register2: number;
  Global2_Register3: number;
  Global3_Register1?: number;
  Global3_Register2?: number;
  Global3_Register3?: number;
  R1_Register1: number;
  R1_Register2?: number;
  R1_Register3?: number;
  G1_Register1: number;
  G1_Register2?: number;
  G1_Register3?: number;
  B1_Register1: number;
  B1_Register2?: number;
  B1_Register3?: number;
  R2_Register1: number;
  R2_Register2?: number;
  R2_Register3: number;
  G2_Register1: number;
  G2_Register2?: number;
  G2_Register3: number;
  B2_Register1: number;
  B2_Register2?: number;
  B2_Register3: number;
  IstwoWayTransmission?: boolean;
  IsGhostRemovalEnhance?: boolean;
  IsSavePower?: boolean;
  IsSavePowerPlus?: boolean;
  FineGrade?: number;
  IsAmplifyCurrent: boolean;
  GlobalGain?: number;
  M: number;
  N: number;
  Dvi: number;
  Gclk?: number;
  ExcessiveTime: number;
  EnDoubleRefresh?: boolean;
  IsDoublePower?: boolean;
  RowChangePoint5359?: number;
}
export interface Chip5359RGBExtendProperty extends Chip5359RGBExtendPropertyBase {
  '@_xsi:type'?: 'Chip5359RGBExtendProperty';
}
export interface Chip5359RGBExtendPropertyEncoded extends Chip5359RGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5359RGBExtendProperty';
}
