import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link LS9960Data}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:11460
 */
export const LS9960Data = t.intersection(
  [
    t.type({
      FriedFreuquance: common.Int32_60, // #11663
      ClkAndPhaseClock: common.Int32_100, // #11759
      ConnnectUnitCount: common.Int32_1, // #11783
      ICNumberOrder: common.string_empty, // #11879
      RowElimination: common.Int32_10, // #11891
      ColElimination: common.Int32_10, // #11903
      ShiftClockList: common.XMLArray(common.Numeric, 'double'), // #12059
      GammaStepupLength: common.Int32_1, // #12071
      GammaModulus: common.Numeric_28, // #12239
      TableMode: common.Int32_2,
    }),
    t.partial({
      PmData: common.Base64, // #11591
      DmFirstData: common.Base64, // #11603
      DmSecondData: common.Base64, // #11615
      DmThridData: common.Base64, // #11627
      WspData: common.Base64, // #11651
      ScanType: common.Int32, // #11675
      MaxFreshRate: common.Int32, // #11687
      MinFreshRate: common.Int32, // #11699
      MinGamaValue: common.Int32, // #11711
      MaxGamaValue: common.Int32, // #11723
      GameTable: common.Base64, // #11735
      ContrastValue: common.Int32, // #11747
      BirghtEfficty: common.Numeric, // #11771
      UnitIcCount: common.Int32, // #11795
      RedJump: common.Int32, // #11807
      GreenJump: common.Int32, // #11819
      BlueJump: common.Int32, // #11831
      RedCurrentValue: common.Int32, // #11843
      GreenCurrentValue: common.Int32, // #11855
      BlueCurrentValue: common.Int32, // #11867
      ClokPhase: common.Int32, // #11915
      ShiftClock: common.Numeric, // #11927
      ScanLineArray: common.Base64, // #11939
      IsSelfMode: common.Bool, // #11951
      MoudleWeidth: common.Int32, // #11963
      MoudleHeight: common.Int32, // #11975
      BrightMaxValue: common.Int32, // #11987
      RGBSQ: common.Int32, // #11999
      RedColPhase: common.Int32, // #12011
      GreenColPhase: common.Int32, // #12023
      BlueColPhase: common.Int32, // #12035
      ConpensationValue: common.Int32, // #12047
      ScanNum: common.Int32, // #12083
      RgbSeq: common.Int32, // #12095
      FirstDarkertoeliminateR: common.Int32, // #12107
      FirstDarkertoeliminateG: common.Int32, // #12119
      FirstDarkertoeliminateB: common.Int32, // #12131
      Vol_blkl: common.Int32, // #12143
      Mode_blkl: common.Int32, // #12155
      MinPulseR: common.Int32, // #12167
      MinPulseG: common.Int32, // #12179
      MinPulseB: common.Int32, // #12191
      BlkIC: common.Int32, // #12203
      ColBankingMode: common.Int32, // #12215
      PllMode: common.Int32, // #12227
      NVersion: common.Int32, // #12251
      CutTime: common.Int32, // #12263
      LowPower: common.Int32, // #12275
      PreVoltageRed: common.Int32, // #12287
      PreVoltageGreen: common.Int32, // #12299
      PreVoltageBlue: common.Int32, // #12311
      Pre96Port: common.Int32,
    }),
  ],
  'LS9960Data',
);
export interface LS9960Data extends t.TypeOf<typeof LS9960Data> {}
