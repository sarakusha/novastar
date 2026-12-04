import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link PumpGroupsLine}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:30670
 */
export const PumpGroupsLine = t.partial(
  {
    Group: common.Int32, // #30671
    Connect: common.Int32, // #30673
    Line: common.Int32, // #30675
  },
  'PumpGroupsLine',
);
export interface PumpGroupsLine extends t.TypeOf<typeof PumpGroupsLine> {}
