import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipSM16017DSRGBVExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16017DS.decompiled.cs:3426
 */
export const ChipSM16017DSRGBVExtendProperty = t.intersection(
  [
    ChipSM16017DSRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16017DSRGBVExtendProperty') }),
  ],
  'ChipSM16017DSRGBVExtendProperty',
);
export interface ChipSM16017DSRGBVExtendProperty extends t.TypeOf<
  typeof ChipSM16017DSRGBVExtendProperty
> {}
