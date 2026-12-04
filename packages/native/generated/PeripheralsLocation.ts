import * as t from 'io-ts';
import * as common from '../lib/common';
import { PeripheralsType, PeripheralsTypeEnum } from './PeripheralsType'; // import
/**
 * Codec for interface {@link PeripheralsLocation}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:75545
 */
export const PeripheralsLocation = t.partial(
  {
    IsEable: common.Bool, // #75546
    CommPort: t.string, // #75548
    FirstSenderSN: t.string, // #75550
    SensorType: PeripheralsType, // #75552
    SenderIndex: common.Int32, // #75554
    PortIndex: common.Int32, // #75556
    FuncCardIndex: common.Int32, // #75558
    SensorIndex: common.Int32, // #75560
  },
  'PeripheralsLocation',
);
export interface PeripheralsLocation extends t.TypeOf<typeof PeripheralsLocation> {
  SensorType?: PeripheralsTypeEnum;
}
