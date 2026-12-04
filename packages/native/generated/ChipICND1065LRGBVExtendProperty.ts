import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipICND1065LExtendProperty } from './ChipICND1065LExtendProperty'; // import
import { ScanType, ScanTypeEnum } from './ScanType'; // import
export const ChipICND1065LRGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipICND1065LExtendProperty, // #678
      GreenProperty: ChipICND1065LExtendProperty, // #680
      BlueProperty: ChipICND1065LExtendProperty, // #682
      VRedProperty: ChipICND1065LExtendProperty, // #684
      RefNumPerVs: common.UInt16, // #686
      SubField: common.UInt8, // #700
      InsertFrameMode: common.Bool, // #714
      ManualSettings: common.Bool, // #728
      LowGrayHighRefMode: common.Bool, // #740
      CustomSubField: common.UInt8, // #754
      ScanType, // #766
      GclkPLL: common.UInt8, // #790
      GclkFreqP: common.UInt8, // #806
      GclkFreqM: common.UInt8, // #822
      IsAdvancedMode: common.Bool, // #838
      SpecialDataLen: common.Int32, // #850
      SpecialRegisterAddr: common.UInt32, // #852
      BadPixivRedGain: common.Int32, // #854
      BadPixivGreenGain: common.Int32, // #866
      BadPointEn_1: common.Int32, // #878
      BadPixivBlueGain: common.Int32, // #890
      IsUseNewModule: common.Bool, // #973
      ChipLibVersion: common.UInt8,
    }),
  ],
  'ChipICND1065LRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND1065LRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND1065L.decompiled.cs:671
 */
export const ChipICND1065LRGBVExtendProperty = t.intersection(
  [
    ChipICND1065LRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND1065LRGBVExtendProperty') }),
  ],
  'ChipICND1065LRGBVExtendProperty',
);
export interface ChipICND1065LRGBVExtendProperty extends t.TypeOf<
  typeof ChipICND1065LRGBVExtendProperty
> {
  RedProperty?: ChipICND1065LExtendProperty;
  GreenProperty?: ChipICND1065LExtendProperty;
  BlueProperty?: ChipICND1065LExtendProperty;
  VRedProperty?: ChipICND1065LExtendProperty;
  ScanType?: ScanTypeEnum;
}
