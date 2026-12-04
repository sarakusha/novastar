import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link BitErrInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2183
 */
export const BitErrInfo = t.partial(
  {
    IsValid: common.Bool, // #2184
    Value: common.Int32, // #2186
  },
  'BitErrInfo',
);
export interface BitErrInfo extends t.TypeOf<typeof BitErrInfo> {}
