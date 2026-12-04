import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9918Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66973
 */
export const LS9918Data = t.intersection(
  [
    t.type({
      BitsNum: common.Int32_2, // #67136
      SubFrameNum: common.Int32_3, // #67172
      FriedFreuquance: common.Int32_60, // #67196
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #67232
      StarRefreshRateList: common.XMLArray(common.Int32, 'int'), // #67256
      MaxRefreshRateList: common.XMLArray(common.Int32, 'int'), // #67280
      HighNumberList: common.XMLArray(common.Int32, 'int'), // #67532
      ModeList: common.XMLArray(t.string, 'string'),
    }),
    t.partial({
      PmData: common.Base64, // #67076
      DmFirstData: common.Base64, // #67088
      DmSecondData: common.Base64, // #67100
      DmThridData: common.Base64, // #67112
      LS9918OEData: common.Base64, // #67148
      Factor: common.Int32, // #67160
      FrequenceDivsion: common.Int32, // #67184
      SystemClock: common.Int32, // #67208
      ShiftClock: common.Numeric, // #67220
      StarRefreshRate: common.Int32, // #67244
      MaxRefreshRate: common.Int32, // #67268
      HighNumber: common.Int32, // #67292
      BrightnessEfficiency: common.Int32, // #67304
      ShiftLenth: common.Int32, // #67316
      ScanType: common.Int32, // #67328
      GammaStartValue: common.Int32, // #67340
      GammaMaxValue: common.Int32, // #67352
      GammaShift: common.Int32, // #67364
      GameTable: common.Base64, // #67376
      ContrastValue: common.Int32, // #67388
      MaxBrightness: common.Int32, // #67400
      RedJump: common.Int32, // #67412
      GreenJump: common.Int32, // #67424
      BlueJump: common.Int32, // #67436
      CompensateValue: common.Numeric, // #67448
      MinWidth: common.Int32, // #67460
      ClockPhase: common.Int32, // #67472
      ShadowZone: common.Int32, // #67484
      RowShadow: common.Int32, // #67496
      LineCharge: common.Int32, // #67508
      ShadowThree: common.Int32, // #67520
      ModeValue: common.Int32, // #67544
      IsLineShadowOK: common.Bool, // #67556
      IsRowSwitch: common.Bool, // #67568
      SelectRowSwitch: common.Int32, // #67580
      Select32Port: common.Int32, // #67592
      FirstLine: common.Int32, // #67604
      RDataPhase: common.Int32, // #67616
      GDataPhase: common.Int32, // #67628
      BDataPhase: common.Int32,
    }),
  ],
  'LS9918Data',
);
export interface LS9918Data extends t.TypeOf<typeof LS9918Data> {}
