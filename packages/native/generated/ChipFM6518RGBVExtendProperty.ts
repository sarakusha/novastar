import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipFM6518ExtendProperty } from './ChipFM6518ExtendProperty'; // import
export const ChipFM6518RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipFM6518ExtendProperty, // #3089
      GreenProperty: ChipFM6518ExtendProperty, // #3091
      BlueProperty: ChipFM6518ExtendProperty, // #3093
      VRedProperty: ChipFM6518ExtendProperty, // #3095
      ScanCount: common.UInt8, // #3101
      IsStarSwipPoint: common.Bool, // #3115
      IsAdvancedModel: common.Bool, // #3129
      IsUseNewModule: common.Bool, // #3141
      ChipLibVersion: common.UInt8, // #3143
    }),
  ],
  'ChipFM6518RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6518RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6518.decompiled.cs:3082
 */
export const ChipFM6518RGBVExtendProperty = t.intersection(
  [
    ChipFM6518RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6518RGBVExtendProperty') }),
  ],
  'ChipFM6518RGBVExtendProperty',
);
export interface ChipFM6518RGBVExtendProperty extends t.TypeOf<
  typeof ChipFM6518RGBVExtendProperty
> {
  RedProperty?: ChipFM6518ExtendProperty;
  GreenProperty?: ChipFM6518ExtendProperty;
  BlueProperty?: ChipFM6518ExtendProperty;
  VRedProperty?: ChipFM6518ExtendProperty;
}
