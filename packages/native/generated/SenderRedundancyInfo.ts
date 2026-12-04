import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SenderRedundancyInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:73510
 */
export const SenderRedundancyInfo = t.partial(
  {
    MasterSenderIndex: common.UInt8, // #73519
    MasterPortIndex: common.UInt8, // #73531
    SlaveSenderIndex: common.UInt8, // #73543
    SlavePortIndex: common.UInt8, // #73555
  },
  'SenderRedundancyInfo',
);
export interface SenderRedundancyInfo extends t.TypeOf<typeof SenderRedundancyInfo> {}
