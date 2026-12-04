import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link SenderRedundancyInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70941
 */
export const SenderRedundancyInfo = t.partial(
  {
    MasterSenderIndex: common.UInt8, // #70950
    MasterPortIndex: common.UInt8, // #70962
    SlaveSenderIndex: common.UInt8, // #70974
    SlavePortIndex: common.UInt8, // #70986
  },
  'SenderRedundancyInfo',
);
export interface SenderRedundancyInfo extends t.TypeOf<typeof SenderRedundancyInfo> {}
