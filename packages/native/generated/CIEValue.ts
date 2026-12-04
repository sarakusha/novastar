import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CIEValue}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:72036
 */
export const CIEValue = t.partial(
  {
    Cx: common.Numeric, // #72043
    Cy: common.Numeric, // #72060
    Y: common.Numeric, // #72077
  },
  'CIEValue',
);
export interface CIEValue extends t.TypeOf<typeof CIEValue> {}
