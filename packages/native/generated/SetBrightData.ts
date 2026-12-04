import * as t from 'io-ts';
import * as common from '../lib/common';
import { AdjustMode, AdjustModeEnum } from './AdjustMode'; // import
import { LightSensorData } from './LightSensorData'; // import
/**
 * Codec for interface {@link SetBrightData}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:141
 */
export const SetBrightData = t.intersection(
  [
    t.type({
      PosNumber: common.UInt8_255, // #188
      SectionNumber: common.UInt8_255, // #200
      MaxLuxData: common.UInt16_65535, // #212
      MinLuxData: common.UInt16_65535, // #224
      MaxAdjustBright: common.UInt8_255, // #236
      MinAdjustBright: common.UInt8_255, // #248
      LightSensorDataList: common.XMLArray(LightSensorData, 'LightSensorData'),
    }),
    t.partial({
      IsHWAutoBright: common.Bool, // #164
      IsConfigurationSetted: common.Bool, // #260
      SelectAdjustMode: AdjustMode,
    }),
  ],
  'SetBrightData',
);
export interface SetBrightData extends t.TypeOf<typeof SetBrightData> {
  SelectAdjustMode?: AdjustModeEnum;
}
