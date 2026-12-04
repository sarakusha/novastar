import * as t from 'io-ts';
import * as common from '../lib/common';
import { ValueInfo } from './ValueInfo'; // import
/**
 * Codec for interface {@link OneModuleInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:76244
 */
export const OneModuleInfo = t.partial(
  {
    IsConnectModule: common.Bool, // #76247
    PowerInfo: ValueInfo, // #76249
    TemperInfo: ValueInfo, // #76251
    WorkTime: common.Int32, // #76253
    ModuleStatusBytes: common.Base64, // #76255
  },
  'OneModuleInfo',
);
export interface OneModuleInfo extends t.TypeOf<typeof OneModuleInfo> {
  PowerInfo?: ValueInfo;
  TemperInfo?: ValueInfo;
}
