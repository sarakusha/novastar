import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipType, ChipTypeEnum } from './ChipType'; // import
import { ScanBoardProperty } from './ScanBoardProperty'; // import
/**
 * Codec for interface {@link BrightAndSBProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:77040
 */
export const BrightAndSBProperty = t.intersection(
  [
    t.type({
      SelectChipType: common.withDefault(ChipType, 'Unknown'),
    }),
    t.partial({
      ScanBoardProp: ScanBoardProperty, // #77041
      FirstRegData: common.Base64, // #77043
      SecondRegData: common.Base64, // #77045
      ThirdRegData: common.Base64,
    }),
  ],
  'BrightAndSBProperty',
);
export interface BrightAndSBProperty extends t.TypeOf<typeof BrightAndSBProperty> {
  ScanBoardProp?: ScanBoardProperty;
  SelectChipType: ChipTypeEnum;
}
