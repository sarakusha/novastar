import * as t from 'io-ts';
import * as common from '../lib/common';
import { DriverCurrentSpeedType, DriverCurrentSpeedTypeEnum } from './DriverCurrentSpeedType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9221ExtendPropertyBase: t.Type<
  ChipMY9221ExtendPropertyBase,
  ChipMY9221ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      DriverSpeed: common.withDefault(DriverCurrentSpeedType, 'Fast'), // #60592
      IsCurrentBreakUp: common.Bool_true, // #60604
      IsInternalOscillator: common.Bool_true, // #60616
      IsDriverLED: common.Bool_true, // #60628
      IsAutoRefreshPicture: common.Bool_true, // #60640
      IsPictrueRepeat: common.Bool_true,
    }),
    t.partial({}),
  ],
  'ChipMY9221ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9221ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60579
 */
export const ChipMY9221ExtendProperty: t.Type<
  ChipMY9221ExtendProperty,
  ChipMY9221ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9221ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9221ExtendProperty') }),
  ],
  'ChipMY9221ExtendProperty',
);
export interface ChipMY9221ExtendPropertyBase extends ChipBaseExtendPropey {
  DriverSpeed: DriverCurrentSpeedTypeEnum;
  IsCurrentBreakUp: boolean;
  IsInternalOscillator: boolean;
  IsDriverLED: boolean;
  IsAutoRefreshPicture: boolean;
  IsPictrueRepeat: boolean;
}
export interface ChipMY9221ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  DriverSpeed: keyof typeof DriverCurrentSpeedTypeEnum;
  IsCurrentBreakUp: boolean;
  IsInternalOscillator: boolean;
  IsDriverLED: boolean;
  IsAutoRefreshPicture: boolean;
  IsPictrueRepeat: boolean;
}
export interface ChipMY9221ExtendProperty extends ChipMY9221ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9221ExtendProperty';
}
export interface ChipMY9221ExtendPropertyEncoded extends ChipMY9221ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9221ExtendProperty';
}
