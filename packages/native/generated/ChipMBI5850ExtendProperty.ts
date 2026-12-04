import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ChipMBI5850ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5850.decompiled.cs:679
 */
export const ChipMBI5850ExtendProperty = t.intersection(
  [
    t.type({
      REG_NUMBER: common.withDefault(common.Int32, 24), // #680
      MBI5850REG: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      GrayScale: common.UInt16, // #689
      EnDoubleRefresh: common.Bool, // #702
      BlankUnitNumPerScan: common.UInt16, // #715
      ExcessiveTime: common.UInt16, // #727
      RowChangePoint: common.UInt16, // #739
      M: common.UInt16, // #751
      N: common.UInt16, // #773
      DVI: common.UInt16, // #795
      ShowsTheGhostGear_R: common.UInt16, // #819
      ShowsTheGhostGear_G: common.UInt16, // #831
      ShowsTheGhostGear_B: common.UInt16, // #843
      ShowsTheGeargradualGhost_R: common.UInt16, // #855
      ShowsTheGeargradualGhost_G: common.UInt16, // #867
      ShowsTheGeargradualGhost_B: common.UInt16, // #879
      HiddenGhostGear_1_R: common.UInt16, // #891
      HiddenGhostGear_1_G: common.UInt16, // #903
      HiddenGhostGear_1_B: common.UInt16, // #915
      HiddenGhostGear_2_R: common.UInt16, // #927
      HiddenGhostGear_2_G: common.UInt16, // #939
      HiddenGhostGear_2_B: common.UInt16, // #951
      HiddenGhostGear_3_R: common.UInt16, // #963
      HiddenGhostGear_3_G: common.UInt16, // #975
      HiddenGhostGear_3_B: common.UInt16, // #987
      LowAshCompensation_R: common.UInt16, // #999
      LowAshCompensation_G: common.UInt16, // #1011
      LowAshCompensation_B: common.UInt16, // #1023
      FailureLEDElimination: common.Bool, // #1035
      DislodgeBadPointsGrade_R: common.UInt8, // #1047
      DislodgeBadPointsGrade_G: common.UInt8, // #1059
      DislodgeBadPointsGrade_B: common.UInt8, // #1071
      Gain_R: common.UInt16, // #1083
      Gain_G: common.UInt16, // #1095
      Gain_B: common.UInt16,
    }),
  ],
  'ChipMBI5850ExtendProperty',
);
export interface ChipMBI5850ExtendProperty extends t.TypeOf<typeof ChipMBI5850ExtendProperty> {}
