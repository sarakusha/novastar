import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ClearViewInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.Equipment.Protocol.TGProtocol.decompiled.cs:3430
 */
export const ClearViewInfo = t.partial(
  {
    Enable: common.Bool, // #3431
    MasterValue: common.Int32, // #3433
    SlaveValue: common.Int32, // #3435
  },
  'ClearViewInfo',
);
export interface ClearViewInfo extends t.TypeOf<typeof ClearViewInfo> {}
