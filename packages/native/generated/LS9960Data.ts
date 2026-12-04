import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9960Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:11785
 */
export const LS9960Data = t.intersection(
  [
    t.type({
      FriedFreuquance: common.Int32_60, // #11986
      ClkAndPhaseClock: common.Int32_100, // #12082
      ConnnectUnitCount: common.Int32_1, // #12106
      ICNumberOrder: common.string_empty, // #12202
      RowElimination: common.Int32_10, // #12214
      ColElimination: common.Int32_10, // #12226
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #12382
      GammaStepupLength: common.Int32_1, // #12394
      GammaModulus: common.Numeric_28, // #12562
      TableMode: common.Int32_2,
    }),
    t.partial({
      PmData: common.Base64, // #11914
      DmFirstData: common.Base64, // #11926
      DmSecondData: common.Base64, // #11938
      DmThridData: common.Base64, // #11950
      WspData: common.Base64, // #11974
      ScanType: common.Int32, // #11998
      MaxFreshRate: common.Int32, // #12010
      MinFreshRate: common.Int32, // #12022
      MinGamaValue: common.Int32, // #12034
      MaxGamaValue: common.Int32, // #12046
      GameTable: common.Base64, // #12058
      ContrastValue: common.Int32, // #12070
      BirghtEfficty: common.Numeric, // #12094
      UnitIcCount: common.Int32, // #12118
      RedJump: common.Int32, // #12130
      GreenJump: common.Int32, // #12142
      BlueJump: common.Int32, // #12154
      RedCurrentValue: common.Int32, // #12166
      GreenCurrentValue: common.Int32, // #12178
      BlueCurrentValue: common.Int32, // #12190
      ClokPhase: common.Int32, // #12238
      ShiftClock: common.Numeric, // #12250
      ScanLineArray: common.Base64, // #12262
      IsSelfMode: common.Bool, // #12274
      MoudleWeidth: common.Int32, // #12286
      MoudleHeight: common.Int32, // #12298
      BrightMaxValue: common.Int32, // #12310
      RGBSQ: common.Int32, // #12322
      RedColPhase: common.Int32, // #12334
      GreenColPhase: common.Int32, // #12346
      BlueColPhase: common.Int32, // #12358
      ConpensationValue: common.Int32, // #12370
      ScanNum: common.Int32, // #12406
      RgbSeq: common.Int32, // #12418
      FirstDarkertoeliminateR: common.Int32, // #12430
      FirstDarkertoeliminateG: common.Int32, // #12442
      FirstDarkertoeliminateB: common.Int32, // #12454
      Vol_blkl: common.Int32, // #12466
      Mode_blkl: common.Int32, // #12478
      MinPulseR: common.Int32, // #12490
      MinPulseG: common.Int32, // #12502
      MinPulseB: common.Int32, // #12514
      BlkIC: common.Int32, // #12526
      ColBankingMode: common.Int32, // #12538
      PllMode: common.Int32, // #12550
      NVersion: common.Int32, // #12574
      CutTime: common.Int32, // #12586
      LowPower: common.Int32, // #12598
      PreVoltageRed: common.Int32, // #12610
      PreVoltageGreen: common.Int32, // #12622
      PreVoltageBlue: common.Int32, // #12634
      Pre96Port: common.Int32,
    }),
  ],
  'LS9960Data',
);
export interface LS9960Data extends t.TypeOf<typeof LS9960Data> {}
