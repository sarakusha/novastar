import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND1065SExtendProperty } from './ChipICND1065SExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND1065SRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34,
    }),
    t.partial({
      RedProperty: ChipICND1065SExtendProperty, // #994
      GreenProperty: ChipICND1065SExtendProperty, // #996
      BlueProperty: ChipICND1065SExtendProperty, // #998
      VRedProperty: ChipICND1065SExtendProperty, // #1000
      RefNumPerVs: common.UInt16, // #1006
      BeginTime: common.UInt8, // #1020
      NumToSubFiled: common.UInt16, // #1034
      SubField: common.UInt8, // #1049
      ScanType, // #1063
      GclkFreqP: common.UInt8, // #1081
      GclkFreqM: common.UInt8, // #1095
      GclkFreqN: common.UInt8, // #1109
      IsAdvancedMode: common.Bool, // #1123
      SaveSetSubfieldByMySelfToConfigfile: common.Bool, // #1139
      SpecialDataLen: common.Int32, // #1151
      SpecialRegisterAddr: common.UInt32, // #1153
      IsUseNewModule: common.Bool, // #1236
      ChipLibVersion: common.UInt8, // #1238
      PointDetectParameter,
    }),
  ],
  'ChipICND1065SRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065SRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065S.decompiled.cs:989
 */
export const ChipICND1065SRGBVExtendProperty = t.intersection(
  [
    ChipICND1065SRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065SRGBVExtendProperty') }),
  ],
  'ChipICND1065SRGBVExtendProperty',
);
export interface ChipICND1065SRGBVExtendProperty extends t.TypeOf<
  typeof ChipICND1065SRGBVExtendProperty
> {
  RedProperty?: ChipICND1065SExtendProperty;
  GreenProperty?: ChipICND1065SExtendProperty;
  BlueProperty?: ChipICND1065SExtendProperty;
  VRedProperty?: ChipICND1065SExtendProperty;
  ScanType?: ScanTypeEnum;
  PointDetectParameter?: PointDetectParameter;
}
