import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import { DetectPointType, DetectPointTypeEnum } from './DetectPointType'; // import
import { ThresholdType, ThresholdTypeEnum } from './ThresholdType'; // import
/**
 * Codec for interface {@link PointDetectConfig}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.GigabitController.ProgramInnerData.decompiled.cs:493
 */
export const PointDetectConfig = t.intersection(
  [
    t.type({
      ScreenSN: common.string_empty, // #524
      ComPort: common.string_empty, // #536
      ScreenIndex: common.Int32_0, // #548
      ScreenChipType: common.withDefault(ChipType, 'Unknown'), // #560
      DetectType: common.withDefault(DetectPointType, 'None'), // #572
      DetectThreshold: common.withDefault(ThresholdType, 'None'), // #584
      IsUseGain: common.Bool_true, // #596
      DetectRedGainStep: common.Int32_32, // #608
      DetectGreenGainStep: common.Int32_32, // #620
      DetectBlueGainStep: common.Int32_32, // #632
      IsSynchronousGain: common.Bool_true, // #644
      IsUsedResistor: common.Bool_false, // #656
      RedResistor: common.Int32_300, // #668
      GreenResistor: common.Int32_300, // #680
      BlueResistor: common.Int32_300,
    }),
    t.partial({}),
  ],
  'PointDetectConfig',
);
export interface PointDetectConfig extends t.TypeOf<typeof PointDetectConfig> {
  ScreenChipType: ChipTypeEnum;
  DetectType: DetectPointTypeEnum;
  DetectThreshold: ThresholdTypeEnum;
}
