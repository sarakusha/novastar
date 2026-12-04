import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CIEValue}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:74657
 */
export const CIEValue = t.partial(
  {
    Cx: common.Numeric, // #74664
    Cy: common.Numeric, // #74681
    Y: common.Numeric, // #74698
  },
  'CIEValue',
);
export interface CIEValue extends t.TypeOf<typeof CIEValue> {}
