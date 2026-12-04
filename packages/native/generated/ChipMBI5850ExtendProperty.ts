import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ChipMBI5850ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5850.decompiled.cs:672
 */
export const ChipMBI5850ExtendProperty = t.intersection(
  [
    t.type({
      REG_NUMBER: common.withDefault(common.Int32, 24), // #673
      MBI5850REG: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      GrayScale: common.UInt16, // #682
      EnDoubleRefresh: common.Bool, // #695
      BlankUnitNumPerScan: common.UInt16, // #708
      ExcessiveTime: common.UInt16, // #720
      RowChangePoint: common.UInt16, // #732
      M: common.UInt16, // #744
      N: common.UInt16, // #766
      DVI: common.UInt16, // #788
      ShowsTheGhostGear_R: common.UInt16, // #812
      ShowsTheGhostGear_G: common.UInt16, // #824
      ShowsTheGhostGear_B: common.UInt16, // #836
      ShowsTheGeargradualGhost_R: common.UInt16, // #848
      ShowsTheGeargradualGhost_G: common.UInt16, // #860
      ShowsTheGeargradualGhost_B: common.UInt16, // #872
      HiddenGhostGear_1_R: common.UInt16, // #884
      HiddenGhostGear_1_G: common.UInt16, // #896
      HiddenGhostGear_1_B: common.UInt16, // #908
      HiddenGhostGear_2_R: common.UInt16, // #920
      HiddenGhostGear_2_G: common.UInt16, // #932
      HiddenGhostGear_2_B: common.UInt16, // #944
      HiddenGhostGear_3_R: common.UInt16, // #956
      HiddenGhostGear_3_G: common.UInt16, // #968
      HiddenGhostGear_3_B: common.UInt16, // #980
      LowAshCompensation_R: common.UInt16, // #992
      LowAshCompensation_G: common.UInt16, // #1004
      LowAshCompensation_B: common.UInt16, // #1016
      FailureLEDElimination: common.Bool, // #1028
      DislodgeBadPointsGrade_R: common.UInt8, // #1040
      DislodgeBadPointsGrade_G: common.UInt8, // #1052
      DislodgeBadPointsGrade_B: common.UInt8, // #1064
      Gain_R: common.UInt16, // #1076
      Gain_G: common.UInt16, // #1088
      Gain_B: common.UInt16,
    }),
  ],
  'ChipMBI5850ExtendProperty',
);
export interface ChipMBI5850ExtendProperty extends t.TypeOf<typeof ChipMBI5850ExtendProperty> {}
