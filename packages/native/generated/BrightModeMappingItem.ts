import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipType, ChipTypeEnum } from './ChipType'; // import
/**
 * Codec for interface {@link BrightModeMappingItem}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:74441
 */
export const BrightModeMappingItem = t.partial(
  {
    DriverChipType: ChipType, // #74442
    FileName: t.string, // #74444
    BrightPercent: common.Numeric, // #74446
    BrightName: t.string, // #74448
    RedGain: common.Int32, // #74450
    GreenGain: common.Int32, // #74452
    BlueGain: common.Int32, // #74454
    VRedGain: common.Int32, // #74456
    RedGainPercent: common.Numeric, // #74458
    GreenGainPercent: common.Numeric, // #74460
    BlueGainPercent: common.Numeric, // #74462
    VRedGainPercent: common.Numeric, // #74464
    GrayDepth: common.Int32, // #74466
  },
  'BrightModeMappingItem',
);
export interface BrightModeMappingItem extends t.TypeOf<typeof BrightModeMappingItem> {
  DriverChipType?: ChipTypeEnum;
}
