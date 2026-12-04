import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5762AExtendPropertyDao,
  ChipMBI5762AExtendPropertyDaoEncoded,
} from './ChipMBI5762AExtendPropertyDao'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5762ARGBVExtendPropertyDaoBase: t.Type<
  ChipMBI5762ARGBVExtendPropertyDaoBase,
  ChipMBI5762ARGBVExtendPropertyDaoBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_128,
    }),
    t.partial({
      RedProperty: ChipMBI5762AExtendPropertyDao, // #4411
      GreenProperty: ChipMBI5762AExtendPropertyDao, // #4413
      BlueProperty: ChipMBI5762AExtendPropertyDao, // #4415
      VRedProperty: ChipMBI5762AExtendPropertyDao, // #4417
      IsUseNewModule: common.Bool, // #4419
      ChipLibVersion: common.UInt8, // #4421
      ScanType: common.UInt8, // #4423
      GrayDepth: common.UInt8, // #4437
      SubField: common.UInt8, // #4451
      LowGrayHomogeneityEnhance: common.UInt8, // #4465
      LineScanSynchronization: common.Bool, // #4479
      HighGrayMissTimeOne: common.UInt8, // #4493
      BlankingTime: common.UInt16, // #4507
      GrayScaleEnhanceMode: common.Bool, // #4522
      RemoveBadPointsEnable: common.Bool, // #4536
      DIV: common.UInt8, // #4550
      GradientTransitionOptimizationTime: common.UInt16, // #4564
      CoefficientM: common.UInt8, // #4579
      GetCoefficientMValue: common.UInt8, // #4595
      DLLRange: common.Bool, // #4619
      DCLKReset: common.Bool, // #4635
      DigitalReset: common.Bool, // #4651
      DLLFunction: common.UInt8, // #4667
      EnhanceDynamicPlusPowerSaving: common.Bool, // #4683
      PowerSavingMode: common.Bool, // #4699
      PerFrameOriginWaitTime: common.UInt16, // #4715
      DLLReset: common.Bool, // #4729
      AdvanceLowGrayscaleColorShiftCompensationOne: common.UInt8, // #4745
      AdvanceLowGrayscaleUniformityOptimization: common.UInt8, // #4761
      GradientCompensation: common.Bool, // #4777
      NTimesRefreshFun: common.Bool, // #4793
      NTimesRefreshNumber: common.UInt8, // #4809
      LowGrayColorCompensationThreeR: common.UInt8, // #4825
      LowGrayColorCompensationThreeG: common.UInt8, // #4842
      LowGrayColorCompensationThreeB: common.UInt8, // #4859
      LowGrayColorCompensationFourR: common.UInt8, // #4876
      LowGrayColorCompensationFourG: common.UInt8, // #4893
      LowGrayColorCompensationFourB: common.UInt8, // #4910
      LowGrayColorCompensationFiveR: common.UInt8, // #4927
      LowGrayColorCompensationFiveG: common.UInt8, // #4941
      LowGrayColorCompensationFiveB: common.UInt8, // #4955
      IsAdvancedMode: common.Bool, // #4969
      SpecialDataLen: common.Int32, // #4981
      SpecialRegisterAddr: common.UInt32, // #4983
      PointDetectParameter,
    }),
  ],
  'ChipMBI5762ARGBVExtendPropertyDaoBase',
);
/**
 * Codec for {@link ChipMBI5762ARGBVExtendPropertyDao}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5762C.decompiled.cs:4402
 */
export const ChipMBI5762ARGBVExtendPropertyDao: t.Type<
  ChipMBI5762ARGBVExtendPropertyDao,
  ChipMBI5762ARGBVExtendPropertyDaoEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5762ARGBVExtendPropertyDaoBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5762ARGBVExtendPropertyDao') }),
  ],
  'ChipMBI5762ARGBVExtendPropertyDao',
);
export interface ChipMBI5762ARGBVExtendPropertyDaoBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5762AExtendPropertyDao;
  GreenProperty?: ChipMBI5762AExtendPropertyDao;
  BlueProperty?: ChipMBI5762AExtendPropertyDao;
  VRedProperty?: ChipMBI5762AExtendPropertyDao;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  GrayDepth?: number;
  SubField?: number;
  LowGrayHomogeneityEnhance?: number;
  LineScanSynchronization?: boolean;
  HighGrayMissTimeOne?: number;
  BlankingTime?: number;
  GrayScaleEnhanceMode?: boolean;
  RemoveBadPointsEnable?: boolean;
  DIV?: number;
  GradientTransitionOptimizationTime?: number;
  CoefficientM?: number;
  GetCoefficientMValue?: number;
  DLLRange?: boolean;
  DCLKReset?: boolean;
  DigitalReset?: boolean;
  DLLFunction?: number;
  EnhanceDynamicPlusPowerSaving?: boolean;
  PowerSavingMode?: boolean;
  PerFrameOriginWaitTime?: number;
  DLLReset?: boolean;
  AdvanceLowGrayscaleColorShiftCompensationOne?: number;
  AdvanceLowGrayscaleUniformityOptimization?: number;
  GradientCompensation?: boolean;
  NTimesRefreshFun?: boolean;
  NTimesRefreshNumber?: number;
  LowGrayColorCompensationThreeR?: number;
  LowGrayColorCompensationThreeG?: number;
  LowGrayColorCompensationThreeB?: number;
  LowGrayColorCompensationFourR?: number;
  LowGrayColorCompensationFourG?: number;
  LowGrayColorCompensationFourB?: number;
  LowGrayColorCompensationFiveR?: number;
  LowGrayColorCompensationFiveG?: number;
  LowGrayColorCompensationFiveB?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipMBI5762ARGBVExtendPropertyDaoBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5762AExtendPropertyDaoEncoded;
  GreenProperty?: ChipMBI5762AExtendPropertyDaoEncoded;
  BlueProperty?: ChipMBI5762AExtendPropertyDaoEncoded;
  VRedProperty?: ChipMBI5762AExtendPropertyDaoEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanType?: number;
  GrayDepth?: number;
  SubField?: number;
  LowGrayHomogeneityEnhance?: number;
  LineScanSynchronization?: boolean;
  HighGrayMissTimeOne?: number;
  BlankingTime?: number;
  GrayScaleEnhanceMode?: boolean;
  RemoveBadPointsEnable?: boolean;
  DIV?: number;
  GradientTransitionOptimizationTime?: number;
  CoefficientM?: number;
  GetCoefficientMValue?: number;
  DLLRange?: boolean;
  DCLKReset?: boolean;
  DigitalReset?: boolean;
  DLLFunction?: number;
  EnhanceDynamicPlusPowerSaving?: boolean;
  PowerSavingMode?: boolean;
  PerFrameOriginWaitTime?: number;
  DLLReset?: boolean;
  AdvanceLowGrayscaleColorShiftCompensationOne?: number;
  AdvanceLowGrayscaleUniformityOptimization?: number;
  GradientCompensation?: boolean;
  NTimesRefreshFun?: boolean;
  NTimesRefreshNumber?: number;
  LowGrayColorCompensationThreeR?: number;
  LowGrayColorCompensationThreeG?: number;
  LowGrayColorCompensationThreeB?: number;
  LowGrayColorCompensationFourR?: number;
  LowGrayColorCompensationFourG?: number;
  LowGrayColorCompensationFourB?: number;
  LowGrayColorCompensationFiveR?: number;
  LowGrayColorCompensationFiveG?: number;
  LowGrayColorCompensationFiveB?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipMBI5762ARGBVExtendPropertyDao extends ChipMBI5762ARGBVExtendPropertyDaoBase {
  '@_xsi:type'?: 'ChipMBI5762ARGBVExtendPropertyDao';
}
export interface ChipMBI5762ARGBVExtendPropertyDaoEncoded extends ChipMBI5762ARGBVExtendPropertyDaoBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5762ARGBVExtendPropertyDao';
}
