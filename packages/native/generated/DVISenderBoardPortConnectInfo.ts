import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link DVISenderBoardPortConnectInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:68111
 */
export const DVISenderBoardPortConnectInfo = t.partial(
  {
    DVIPortIndex: common.UInt8, // #68112
    SenderBoardIndex: common.UInt8, // #68114
  },
  'DVISenderBoardPortConnectInfo',
);
export interface DVISenderBoardPortConnectInfo extends t.TypeOf<
  typeof DVISenderBoardPortConnectInfo
> {}
