import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICN2260ExtendProperty } from './ChipICN2260ExtendProperty'; // import
export const ChipICN2260RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_238, // #4605
      PhaseTwo: common.Int32_3, // #4607
      DclkUnitCycle: common.Int32_2,
    }),
    t.partial({
      ScanPropertyRegister: ChipICN2260ExtendProperty, // #4601
      IsUseNewModule: common.Bool, // #4603
      PhaseOne: common.Int32, // #4609
      IsOpenICCorrect: common.Bool, // #4611
      ChipLibVersion: common.UInt8, // #4613
      P: common.UInt8, // #4615
      M: common.UInt8, // #4627
      N: common.UInt8, // #4639
      SubFieldss: common.UInt8, // #4651
      SubFields: common.UInt8, // #4653
      GclkNumberEn: common.Bool, // #4698
      ChannelChoice: common.UInt8, // #4710
      Exp_timeR: common.UInt8, // #4722
      Exp_timeG: common.UInt8, // #4734
      Exp_timeB: common.UInt8, // #4746
      SubFieldsAuto: common.UInt8, // #4758
      FirstDataLen: common.Int32, // #4770
      FirstStartIndex: common.Int32, // #4772
      FirstRegisterAddr: common.Int32, // #4774
      SpecialDataLen: common.Int32, // #4776
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICN2260RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICN2260RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2260.decompiled.cs:4592
 */
export const ChipICN2260RGBVExtendProperty = t.intersection(
  [
    ChipICN2260RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICN2260RGBVExtendProperty') }),
  ],
  'ChipICN2260RGBVExtendProperty',
);
export interface ChipICN2260RGBVExtendProperty extends t.TypeOf<
  typeof ChipICN2260RGBVExtendProperty
> {
  ScanPropertyRegister?: ChipICN2260ExtendProperty;
}
