import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ChipBaseExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:30462
 */
export const ChipBaseExtendPropey: t.Type<
  ChipBaseExtendPropey,
  ChipBaseExtendPropeyEncoded,
  unknown
> = t.partial(
  {
    IsSetLowEffectGamma: common.Bool, // #30472
  },
  'ChipBaseExtendPropey',
);
export interface ChipBaseExtendPropey {
  IsSetLowEffectGamma?: boolean;
}
export type ChipBaseExtendPropeyEncoded = ChipBaseExtendPropey;
