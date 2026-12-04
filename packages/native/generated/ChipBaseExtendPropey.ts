import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ChipBaseExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:32017
 */
export const ChipBaseExtendPropey: t.Type<
  ChipBaseExtendPropey,
  ChipBaseExtendPropeyEncoded,
  unknown
> = t.partial(
  {
    RegGoups: common.Base64, // #32021
    IsSetLowEffectGamma: common.Bool, // #32029
  },
  'ChipBaseExtendPropey',
);
export interface ChipBaseExtendPropey {
  RegGoups?: Uint8Array;
  IsSetLowEffectGamma?: boolean;
}
export interface ChipBaseExtendPropeyEncoded {
  RegGoups?: string;
  IsSetLowEffectGamma?: boolean;
}
