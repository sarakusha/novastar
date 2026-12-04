import * as t from 'io-ts';
import * as common from '../lib/common';
import { EnLightSensorSite, EnLightSensorSiteEnum } from './EnLightSensorSite'; // import
/**
 * Codec for interface {@link LightSensorData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:479
 */
export const LightSensorData = t.intersection(
  [
    t.type({
      POS_STORAGE_SPACE: common.Int32_16, // #488
      LightSensorSite: common.withDefault(EnLightSensorSite, 'None'), // #490
      FunctionCardPosSite: common.UInt16_65535, // #502
      PortAddrPosSite: common.UInt8_255, // #514
      PosInFunctionCardAddr: common.UInt8_255,
    }),
    t.partial({}),
  ],
  'LightSensorData',
);
export interface LightSensorData extends t.TypeOf<typeof LightSensorData> {
  LightSensorSite: EnLightSensorSiteEnum;
}
