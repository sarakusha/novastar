import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CabinetInDevice}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.CommonInfoAccessor.decompiled.cs:1573
 */
export const CabinetInDevice = t.intersection(
  [
    t.type({
      DevID: common.UInt32_0, // #1590
      NetPort: common.UInt32_0, // #1602
      ConnectID: common.UInt32_0, // #1614
      XPos: common.Int32_0, // #1626
      YPos: common.Int32_0, // #1638
      Width: common.UInt32_0, // #1650
      Height: common.UInt32_0,
    }),
    t.partial({
      GroupID: common.UInt8, // #1674
      RowIndexInScreen: common.Int32, // #1686
      ColIndexInScreen: common.Int32, // #1688
      DviIndex: common.UInt8,
    }),
  ],
  'CabinetInDevice',
);
export interface CabinetInDevice extends t.TypeOf<typeof CabinetInDevice> {}
