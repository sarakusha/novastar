import * as t from 'io-ts';
import * as common from '../lib/common';
import { RedundantStateType } from './RedundantStateType'; // import
/**
 * Codec for interface {@link RedundantStateInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:76350
 */
export const RedundantStateInfo = t.intersection(
  [
    t.type({
      CommPort: common.string_empty,
    }),
    t.partial({
      SenderIndex: common.UInt8, // #76353
      PortCount: common.Int32, // #76355
      RedundantStateTypeList: t.record(common.Int32, RedundantStateType),
    }),
  ],
  'RedundantStateInfo',
);
export interface RedundantStateInfo extends t.TypeOf<typeof RedundantStateInfo> {}
