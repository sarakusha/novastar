import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipType, ChipTypeEnum } from './ChipType'; // import
/**
 * Codec for interface {@link BrightModeMappingItem}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:77065
 */
export const BrightModeMappingItem = t.partial(
  {
    DriverChipType: ChipType, // #77066
    FileName: t.string, // #77068
    BrightPercent: common.Numeric, // #77070
    BrightName: t.string, // #77072
    RedGain: common.Int32, // #77074
    GreenGain: common.Int32, // #77076
    BlueGain: common.Int32, // #77078
    VRedGain: common.Int32, // #77080
    RedGainPercent: common.Numeric, // #77082
    GreenGainPercent: common.Numeric, // #77084
    BlueGainPercent: common.Numeric, // #77086
    VRedGainPercent: common.Numeric, // #77088
    GrayDepth: common.Int32, // #77090
  },
  'BrightModeMappingItem',
);
export interface BrightModeMappingItem extends t.TypeOf<typeof BrightModeMappingItem> {
  DriverChipType?: ChipTypeEnum;
}
