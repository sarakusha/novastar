import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipLSExtendPropertyBase, ChipLSExtendPropertyBaseEncoded } from './ChipLSExtendProperty';
export const ChipLS6850ExtendPropertyBase: t.Type<
  ChipLS6850ExtendPropertyBase,
  ChipLS6850ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipLSExtendPropertyBase,
    t.type({
      PictureOptimizationValue: common.withDefault(common.Numeric, 3),
    }),
    t.partial({
      MidGrayColorComp6850One: common.Int32, // #606
      MidGrayColorComp6850Two: common.Int32, // #608
      MidGrayColorComp6850Three: common.Int32, // #610
      GammaBits: common.Int32, // #612
      HighGrayCompensationBox1: common.Numeric, // #614
      HighGrayCompensationBox2: common.Numeric, // #616
      HighGrayCompensationBox3: common.Numeric,
    }),
  ],
  'ChipLS6850ExtendPropertyBase',
);
/**
 * Codec for {@link ChipLS6850ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipLS6850.decompiled.cs:577
 */
export const ChipLS6850ExtendProperty: t.Type<
  ChipLS6850ExtendProperty,
  ChipLS6850ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipLS6850ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipLS6850ExtendProperty') }),
  ],
  'ChipLS6850ExtendProperty',
);
export interface ChipLS6850ExtendPropertyBase extends ChipLSExtendPropertyBase {
  PictureOptimizationValue: number;
  MidGrayColorComp6850One?: number;
  MidGrayColorComp6850Two?: number;
  MidGrayColorComp6850Three?: number;
  GammaBits?: number;
  HighGrayCompensationBox1?: number;
  HighGrayCompensationBox2?: number;
  HighGrayCompensationBox3?: number;
}
export interface ChipLS6850ExtendPropertyBaseEncoded extends ChipLSExtendPropertyBaseEncoded {
  PictureOptimizationValue: number;
  MidGrayColorComp6850One?: number;
  MidGrayColorComp6850Two?: number;
  MidGrayColorComp6850Three?: number;
  GammaBits?: number;
  HighGrayCompensationBox1?: number;
  HighGrayCompensationBox2?: number;
  HighGrayCompensationBox3?: number;
}
export interface ChipLS6850ExtendProperty extends ChipLS6850ExtendPropertyBase {
  '@_xsi:type'?: 'ChipLS6850ExtendProperty';
}
export interface ChipLS6850ExtendPropertyEncoded extends ChipLS6850ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipLS6850ExtendProperty';
}
