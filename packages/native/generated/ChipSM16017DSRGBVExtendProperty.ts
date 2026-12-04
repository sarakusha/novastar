import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16017DSRGBVExtendPropertyBase: t.Type<
  ChipSM16017DSRGBVExtendPropertyBase,
  ChipSM16017DSRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedRegValue: common.UInt16, // #3434
      GreenRegValue: common.UInt16, // #3436
      BlueRegValue: common.UInt16, // #3438
      VRedRegValue: common.UInt16, // #3440
      IsUseNewModule: common.Bool, // #3442
      FirstDataLen: common.Int32, // #3444
      FirstStartIndex: common.Int32, // #3446
      FirstRegisterAddr: common.Int32, // #3448
    }),
  ],
  'ChipSM16017DSRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16017DSRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16017DS.decompiled.cs:3431
 */
export const ChipSM16017DSRGBVExtendProperty: t.Type<
  ChipSM16017DSRGBVExtendProperty,
  ChipSM16017DSRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16017DSRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16017DSRGBVExtendProperty') }),
  ],
  'ChipSM16017DSRGBVExtendProperty',
);
export interface ChipSM16017DSRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedRegValue?: number;
  GreenRegValue?: number;
  BlueRegValue?: number;
  VRedRegValue?: number;
  IsUseNewModule?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipSM16017DSRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedRegValue?: number;
  GreenRegValue?: number;
  BlueRegValue?: number;
  VRedRegValue?: number;
  IsUseNewModule?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipSM16017DSRGBVExtendProperty extends ChipSM16017DSRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16017DSRGBVExtendProperty';
}
export interface ChipSM16017DSRGBVExtendPropertyEncoded extends ChipSM16017DSRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16017DSRGBVExtendProperty';
}
