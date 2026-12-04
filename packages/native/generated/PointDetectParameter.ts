import * as t from 'io-ts';
import * as common from '../lib/common';
import { DetectPointType, DetectPointTypeEnum } from './DetectPointType'; // import
import { RegisterGroupType, RegisterGroupTypeEnum } from './RegisterGroupType'; // import
import { ThresholdType, ThresholdTypeEnum } from './ThresholdType'; // import
/**
 * Codec for interface {@link PointDetectParameter}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:986
 */
export const PointDetectParameter = t.intersection(
  [
    t.type({
      SupportDetectPointTypes: common.XMLArray(DetectPointType, 'DetectPointType'),
    }),
    t.partial({
      DetectType: DetectPointType, // #987
      IsUseThreshold: common.Bool, // #989
      IsUseThresholdRange: common.Bool, // #991
      Threshold: ThresholdType, // #993
      ThresholdGradeRange: common.UInt8, // #995
      ROpenThresholdRange: common.UInt8, // #997
      GOpenThresholdRange: common.UInt8, // #999
      BOpenThresholdRange: common.UInt8, // #1001
      ThresholdGradeCount: common.Int32, // #1003
      IsNeedConfigRegister: common.Bool, // #1005
      ConfigGroupType: RegisterGroupType, // #1007
      TheTallyMode: common.UInt8, // #1009
      DetectTypeValue: common.Int32, // #1011
      IsChipToolICSupportDetectPoint: common.Bool,
    }),
  ],
  'PointDetectParameter',
);
export interface PointDetectParameter extends t.TypeOf<typeof PointDetectParameter> {
  DetectType?: DetectPointTypeEnum;
  Threshold?: ThresholdTypeEnum;
  ConfigGroupType?: RegisterGroupTypeEnum;
}
