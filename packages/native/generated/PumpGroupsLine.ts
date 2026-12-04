import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link PumpGroupsLine}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:29122
 */
export const PumpGroupsLine = t.partial(
  {
    Group: common.Int32, // #29123
    Connect: common.Int32, // #29125
    Line: common.Int32, // #29127
  },
  'PumpGroupsLine',
);
export interface PumpGroupsLine extends t.TypeOf<typeof PumpGroupsLine> {}
