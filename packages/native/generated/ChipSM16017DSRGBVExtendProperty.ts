import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSM16017DSRGBVExtendPropertyBase: t.Type<
  ChipSM16017DSRGBVExtendPropertyBase,
  ChipSM16017DSRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedRegValue: common.UInt16, // #3431
      GreenRegValue: common.UInt16, // #3433
      BlueRegValue: common.UInt16, // #3435
      VRedRegValue: common.UInt16, // #3437
      IsUseNewModule: common.Bool, // #3439
      FirstDataLen: common.Int32, // #3441
      FirstStartIndex: common.Int32, // #3443
      FirstRegisterAddr: common.Int32, // #3445
    }),
  ],
  'ChipSM16017DSRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16017DSRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16017DS.decompiled.cs:3428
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
export type ChipSM16017DSRGBVExtendPropertyBaseEncoded = ChipSM16017DSRGBVExtendPropertyBase;
export interface ChipSM16017DSRGBVExtendProperty extends ChipSM16017DSRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16017DSRGBVExtendProperty';
}
export type ChipSM16017DSRGBVExtendPropertyEncoded = ChipSM16017DSRGBVExtendProperty;
