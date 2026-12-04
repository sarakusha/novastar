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
      Global1_Register1: common.withDefault(common.UInt16, 16448), // #47603
      Global1_Register2: common.withDefault(common.UInt16, 8252), // #47616
      Global1_Register3: common.withDefault(common.UInt16, 3132), // #47642
      Global2_Register2: common.UInt16_4096, // #47655
      Global2_Register3: common.withDefault(common.UInt16, 16319), // #47707
      R1_Register1: common.UInt16_16384, // #47746
      G1_Register1: common.UInt16_16384, // #47785
      B1_Register1: common.UInt16_16384, // #47824
      R2_Register1: common.UInt16_508, // #47850
      R2_Register3: common.UInt16_15872, // #47863
      G2_Register1: common.UInt16_508, // #47889
      G2_Register3: common.UInt16_15872, // #47902
      B2_Register1: common.UInt16_508, // #47928
      B2_Register3: common.UInt16_15872, // #48005
      IsAmplifyCurrent: common.Bool_true, // #48031
      M: common.withDefault(common.Int32, 127), // #48044
      N: common.Int32_15, // #48057
      Dvi: common.Int32_3, // #48083
      ExcessiveTime: common.Int32_60,
    }),
    t.partial({
      RextendProperty: Chip5359ExtendProperty, // #47554
      GextendProperty: Chip5359ExtendProperty, // #47556
      BextendProperty: Chip5359ExtendProperty, // #47558
      IsAdvancedMode: common.Bool, // #47629
      Global2_Register1: common.UInt16, // #47668
      Global3_Register1: common.UInt16, // #47681
      Global3_Register2: common.UInt16, // #47694
      Global3_Register3: common.UInt16, // #47720
      R1_Register2: common.UInt16, // #47733
      R1_Register3: common.UInt16, // #47759
      G1_Register2: common.UInt16, // #47772
      G1_Register3: common.UInt16, // #47798
      B1_Register2: common.UInt16, // #47811
      B1_Register3: common.UInt16, // #47837
      R2_Register2: common.UInt16, // #47876
      G2_Register2: common.UInt16, // #47915
      B2_Register2: common.UInt16, // #47941
      IstwoWayTransmission: common.Bool, // #47954
      IsGhostRemovalEnhance: common.Bool, // #47967
      IsSavePower: common.Bool, // #47980
      IsSavePowerPlus: common.Bool, // #47993
      FineGrade: common.Int32, // #48018
      GlobalGain: common.Int32, // #48070
      Gclk: common.Int32, // #48096
      EnDoubleRefresh: common.Bool, // #48109
      IsDoublePower: common.Bool, // #48122
      RowChangePoint5359: common.UInt16,
    }),
  ],
  'Chip5359RGBExtendPropertyBase',
);
/**
 * Codec for {@link Chip5359RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:47496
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
