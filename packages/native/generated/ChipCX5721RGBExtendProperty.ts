import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipCX5721ExtendProperty } from './ChipCX5721ExtendProperty'; // import
export const ChipCX5721RGBExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_5,
    }),
    t.partial({
      RedProperty: ChipCX5721ExtendProperty, // #283
      GreenProperty: ChipCX5721ExtendProperty, // #285
      BlueProperty: ChipCX5721ExtendProperty, // #287
      VRedProperty: ChipCX5721ExtendProperty, // #289
      IsUseNewModule: common.Bool, // #295
      ChipLibVersion: common.UInt8, // #297
      GrayScaleEnhancementEn: common.Bool, // #299
      PartNumRef: common.UInt8, // #313
      ScanCount: common.UInt8, // #329
      GrayCutting64Sections: common.UInt8, // #343
      GradientOptimizationSwitchEn: common.Bool, // #357
      LowGrayHighRef: common.UInt8, // #371
      OpenOrShortMode: common.Bool, // #385
      ShortGrade: common.UInt8, // #399
      OpenGrade: common.UInt8, // #413
      EnableShortMode: common.Bool, // #427
      EnableOpenMode: common.Bool, // #441
      IsAdvancedMode: common.Bool, // #455
      SpecialDataLen: common.Int32, // #467
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipCX5721RGBExtendPropertyBase',
);
/**
 * Codec for {@link ChipCX5721RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCX5721.decompiled.cs:278
 */
export const ChipCX5721RGBExtendProperty = t.intersection(
  [
    ChipCX5721RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCX5721RGBExtendProperty') }),
  ],
  'ChipCX5721RGBExtendProperty',
);
export interface ChipCX5721RGBExtendProperty extends t.TypeOf<typeof ChipCX5721RGBExtendProperty> {
  RedProperty?: ChipCX5721ExtendProperty;
  GreenProperty?: ChipCX5721ExtendProperty;
  BlueProperty?: ChipCX5721ExtendProperty;
  VRedProperty?: ChipCX5721ExtendProperty;
}
