import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICN2260ExtendProperty,
  ChipICN2260ExtendPropertyEncoded,
} from './ChipICN2260ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICN2260RGBVExtendPropertyBase: t.Type<
  ChipICN2260RGBVExtendPropertyBase,
  ChipICN2260RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #4608
      PhaseTwo: common.Int32_3, // #4610
      DclkUnitCycle: common.Int32_2,
    }),
    t.partial({
      ScanPropertyRegister: ChipICN2260ExtendProperty, // #4604
      IsUseNewModule: common.Bool, // #4606
      PhaseOne: common.Int32, // #4612
      IsOpenICCorrect: common.Bool, // #4614
      ChipLibVersion: common.UInt8, // #4616
      P: common.UInt8, // #4618
      M: common.UInt8, // #4630
      N: common.UInt8, // #4642
      SubFieldss: common.UInt8, // #4654
      SubFields: common.UInt8, // #4656
      GclkNumberEn: common.Bool, // #4701
      ChannelChoice: common.UInt8, // #4713
      Exp_timeR: common.UInt8, // #4725
      Exp_timeG: common.UInt8, // #4737
      Exp_timeB: common.UInt8, // #4749
      SubFieldsAuto: common.UInt8, // #4761
      FirstDataLen: common.Int32, // #4773
      FirstStartIndex: common.Int32, // #4775
      FirstRegisterAddr: common.Int32, // #4777
      SpecialDataLen: common.Int32, // #4779
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICN2260RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2260.decompiled.cs:4597
 */
export const ChipICN2260RGBVExtendProperty: t.Type<
  ChipICN2260RGBVExtendProperty,
  ChipICN2260RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICN2260RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2260RGBVExtendProperty') }),
  ],
  'ChipICN2260RGBVExtendProperty',
);
export interface ChipICN2260RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  ScanPropertyRegister?: ChipICN2260ExtendProperty;
  IsUseNewModule?: boolean;
  PhaseOne?: number;
  PhaseTwo: number;
  DclkUnitCycle: number;
  IsOpenICCorrect?: boolean;
  ChipLibVersion?: number;
  P?: number;
  M?: number;
  N?: number;
  SubFieldss?: number;
  SubFields?: number;
  GclkNumberEn?: boolean;
  ChannelChoice?: number;
  Exp_timeR?: number;
  Exp_timeG?: number;
  Exp_timeB?: number;
  SubFieldsAuto?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICN2260RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  ScanPropertyRegister?: ChipICN2260ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  PhaseOne?: number;
  PhaseTwo: number;
  DclkUnitCycle: number;
  IsOpenICCorrect?: boolean;
  ChipLibVersion?: number;
  P?: number;
  M?: number;
  N?: number;
  SubFieldss?: number;
  SubFields?: number;
  GclkNumberEn?: boolean;
  ChannelChoice?: number;
  Exp_timeR?: number;
  Exp_timeG?: number;
  Exp_timeB?: number;
  SubFieldsAuto?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipICN2260RGBVExtendProperty extends ChipICN2260RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICN2260RGBVExtendProperty';
}
export interface ChipICN2260RGBVExtendPropertyEncoded extends ChipICN2260RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICN2260RGBVExtendProperty';
}
