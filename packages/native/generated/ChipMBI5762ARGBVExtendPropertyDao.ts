import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5762AExtendPropertyDao } from './ChipMBI5762AExtendPropertyDao'; // import
export const ChipMBI5762ARGBVExtendPropertyDaoBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_128,
    }),
    t.partial({
      RedProperty: ChipMBI5762AExtendPropertyDao, // #4316
      GreenProperty: ChipMBI5762AExtendPropertyDao, // #4318
      BlueProperty: ChipMBI5762AExtendPropertyDao, // #4320
      VRedProperty: ChipMBI5762AExtendPropertyDao, // #4322
      IsUseNewModule: common.Bool, // #4324
      ChipLibVersion: common.UInt8, // #4326
      ScanType: common.UInt8, // #4328
      GrayDepth: common.UInt8, // #4342
      SubField: common.UInt8, // #4356
      LowGrayHomogeneityEnhance: common.UInt8, // #4370
      LineScanSynchronization: common.Bool, // #4384
      HighGrayMissTimeOne: common.UInt8, // #4398
      BlankingTime: common.UInt16, // #4412
      GrayScaleEnhanceMode: common.Bool, // #4427
      RemoveBadPointsEnable: common.Bool, // #4441
      DIV: common.UInt8, // #4455
      GradientTransitionOptimizationTime: common.UInt16, // #4469
      CoefficientM: common.UInt8, // #4484
      GetCoefficientMValue: common.UInt8, // #4500
      DLLRange: common.Bool, // #4524
      DCLKReset: common.Bool, // #4540
      DigitalReset: common.Bool, // #4556
      DLLFunction: common.UInt8, // #4572
      EnhanceDynamicPlusPowerSaving: common.Bool, // #4588
      PowerSavingMode: common.Bool, // #4604
      PerFrameOriginWaitTime: common.UInt16, // #4620
      DLLReset: common.Bool, // #4634
      AdvanceLowGrayscaleColorShiftCompensationOne: common.UInt8, // #4650
      AdvanceLowGrayscaleUniformityOptimization: common.UInt8, // #4666
      GradientCompensation: common.Bool, // #4682
      NTimesRefreshFun: common.Bool, // #4698
      NTimesRefreshNumber: common.UInt8, // #4714
      LowGrayColorCompensationThreeR: common.UInt8, // #4730
      LowGrayColorCompensationThreeG: common.UInt8, // #4747
      LowGrayColorCompensationThreeB: common.UInt8, // #4764
      LowGrayColorCompensationFourR: common.UInt8, // #4781
      LowGrayColorCompensationFourG: common.UInt8, // #4798
      LowGrayColorCompensationFourB: common.UInt8, // #4815
      LowGrayColorCompensationFiveR: common.UInt8, // #4832
      LowGrayColorCompensationFiveG: common.UInt8, // #4846
      LowGrayColorCompensationFiveB: common.UInt8, // #4860
      IsAdvancedMode: common.Bool, // #4874
      SpecialDataLen: common.Int32, // #4886
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5762ARGBVExtendPropertyDaoBase',
);
/**
 * Codec for {@link ChipMBI5762ARGBVExtendPropertyDao}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5762C.decompiled.cs:4305
 */
export const ChipMBI5762ARGBVExtendPropertyDao = t.intersection(
  [
    ChipMBI5762ARGBVExtendPropertyDaoBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5762ARGBVExtendPropertyDao') }),
  ],
  'ChipMBI5762ARGBVExtendPropertyDao',
);
export interface ChipMBI5762ARGBVExtendPropertyDao extends t.TypeOf<
  typeof ChipMBI5762ARGBVExtendPropertyDao
> {
  RedProperty?: ChipMBI5762AExtendPropertyDao;
  GreenProperty?: ChipMBI5762AExtendPropertyDao;
  BlueProperty?: ChipMBI5762AExtendPropertyDao;
  VRedProperty?: ChipMBI5762AExtendPropertyDao;
}
