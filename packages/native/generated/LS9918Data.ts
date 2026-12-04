import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9918Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:69366
 */
export const LS9918Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #69527
      SubFrameNum: common.Int32_3, // #69563
      FriedFreuquance: common.Int32_60, // #69587
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #69623
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #69647
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #69671
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #69923
      ModeList: common.XMLArray(t.string, 'string'),
    }),
    t.partial({
      PmData: common.Base64, // #69467
      DmFirstData: common.Base64, // #69479
      DmSecondData: common.Base64, // #69491
      DmThridData: common.Base64, // #69503
      LS9918OEData: common.Base64, // #69539
      Factor: common.Int32, // #69551
      FrequenceDivsion: common.Int32, // #69575
      SystemClock: common.Int32, // #69599
      ShiftClock: common.Numeric, // #69611
      StarRefreshRate: common.Int32, // #69635
      MaxRefreshRate: common.Int32, // #69659
      HighNumber: common.Int32, // #69683
      BrightnessEfficiency: common.Int32, // #69695
      ShiftLenth: common.Int32, // #69707
      ScanType: common.Int32, // #69719
      GammaStartValue: common.Int32, // #69731
      GammaMaxValue: common.Int32, // #69743
      GammaShift: common.Int32, // #69755
      GameTable: common.Base64, // #69767
      ContrastValue: common.Int32, // #69779
      MaxBrightness: common.Int32, // #69791
      RedJump: common.Int32, // #69803
      GreenJump: common.Int32, // #69815
      BlueJump: common.Int32, // #69827
      CompensateValue: common.Numeric, // #69839
      MinWidth: common.Int32, // #69851
      ClockPhase: common.Int32, // #69863
      ShadowZone: common.Int32, // #69875
      RowShadow: common.Int32, // #69887
      LineCharge: common.Int32, // #69899
      ShadowThree: common.Int32, // #69911
      ModeValue: common.Int32, // #69935
      IsLineShadowOK: common.Bool, // #69947
      IsRowSwitch: common.Bool, // #69959
      SelectRowSwitch: common.Int32, // #69971
      Select32Port: common.Int32, // #69983
      FirstLine: common.Int32, // #69995
      RDataPhase: common.Int32, // #70007
      GDataPhase: common.Int32, // #70019
      BDataPhase: common.Int32,
    }),
  ],
  'LS9918Data',
);
export interface LS9918Data extends t.TypeOf<typeof LS9918Data> {}
