import * as t from 'io-ts';
import * as common from '../lib/common';
import { PeripheralsType, PeripheralsTypeEnum } from './PeripheralsType'; // import
/**
 * Codec for interface {@link PeripheralsLocation}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:72921
 */
export const PeripheralsLocation = t.partial(
  {
    IsEable: common.Bool, // #72923
    CommPort: t.string, // #72925
    FirstSenderSN: t.string, // #72927
    SensorType: PeripheralsType, // #72929
    SenderIndex: common.Int32, // #72931
    PortIndex: common.Int32, // #72933
    FuncCardIndex: common.Int32, // #72935
    SensorIndex: common.Int32, // #72937
  },
  'PeripheralsLocation',
);
export interface PeripheralsLocation extends t.TypeOf<typeof PeripheralsLocation> {
  SensorType?: PeripheralsTypeEnum;
}
