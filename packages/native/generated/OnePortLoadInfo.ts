import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanBoardConnectType, ScanBoardConnectTypeEnum } from './ScanBoardConnectType'; // import
/**
 * Codec for interface {@link OnePortLoadInfo}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.CommonInfoAccessor.decompiled.cs:1463
 */
export const OnePortLoadInfo = t.intersection(
  [
    t.type({
      Port: common.UInt8_0, // #1476
      LineType: common.withDefault(ScanBoardConnectType, 'LeftTop_Horizontal'), // #1488
      StartCabCol: common.UInt16_0, // #1500
      StartCabRow: common.UInt16_0, // #1512
      EndCabCol: common.UInt16_0, // #1524
      EndCabRow: common.UInt16_0,
    }),
    t.partial({}),
  ],
  'OnePortLoadInfo',
);
export interface OnePortLoadInfo extends t.TypeOf<typeof OnePortLoadInfo> {
  LineType: ScanBoardConnectTypeEnum;
}
