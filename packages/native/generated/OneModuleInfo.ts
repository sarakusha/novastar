import * as t from 'io-ts';
import * as common from '../lib/common';
import { BitErrInfo } from './BitErrInfo'; // import
import { ValueInfo } from './ValueInfo'; // import
/**
 * Codec for interface {@link OneModuleInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:79189
 */
export const OneModuleInfo = t.partial(
  {
    IsConnectModule: common.Bool, // #79190
    PowerInfo: ValueInfo, // #79192
    TemperInfo: ValueInfo, // #79194
    WorkTime: common.Int32, // #79196
    ModuleStatusBytes: common.Base64, // #79198
    IsConnectModuleTBS: common.Bool, // #79200
    PowerInfoTBS: ValueInfo, // #79202
    TemperInfoTBS: ValueInfo, // #79204
    BitErrInfoTBS: BitErrInfo, // #79206
  },
  'OneModuleInfo',
);
export interface OneModuleInfo extends t.TypeOf<typeof OneModuleInfo> {
  PowerInfo?: ValueInfo;
  TemperInfo?: ValueInfo;
  PowerInfoTBS?: ValueInfo;
  TemperInfoTBS?: ValueInfo;
  BitErrInfoTBS?: BitErrInfo;
}
