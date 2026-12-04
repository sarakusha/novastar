import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { DriverCurrentSpeedType, DriverCurrentSpeedTypeEnum } from './DriverCurrentSpeedType'; // import
export const ChipMY9221ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      DriverSpeed: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #58201
      IsCurrentBreakUp: common.Bool_true, // #58213
      IsInternalOscillator: common.Bool_true, // #58225
      IsDriverLED: common.Bool_true, // #58237
      IsAutoRefreshPicture: common.Bool_true, // #58249
      IsPictrueRepeat: common.Bool_true,
    }),
    t.partial({}),
  ],
  'ChipMY9221ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9221ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:58187
 */
export const ChipMY9221ExtendProperty = t.intersection(
  [
    ChipMY9221ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9221ExtendProperty') }),
  ],
  'ChipMY9221ExtendProperty',
);
export interface ChipMY9221ExtendProperty extends t.TypeOf<typeof ChipMY9221ExtendProperty> {
  DriverSpeed: DriverCurrentSpeedTypeEnum;
}
