import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeChipParamBase } from './DecodeChipParamBase'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
export const ChipMBI5988DecodeParamBase = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #687
      IsNewDecodeType: common.Bool, // #697
      FirstRegValue: common.UInt16, // #699
      SecondRegValue: common.UInt16, // #701
      ThirdRegValue: common.UInt16, // #703
      FourthRegValue: common.UInt16, // #705
      MY5988ICNumber: common.UInt16, // #707
      EliminateShortCircuit: common.Bool, // #709
      EliminateShortCircuitLevel: common.UInt8, // #721
      Overheating: common.Bool, // #733
      ICNumber: common.Int32, // #745
      ICNumberEn: common.Bool, // #757
    }),
  ],
  'ChipMBI5988DecodeParamBase',
);
/**
 * Codec for {@link ChipMBI5988DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5988.decompiled.cs:683
 */
export const ChipMBI5988DecodeParam = t.intersection(
  [ChipMBI5988DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipMBI5988DecodeParam') })],
  'ChipMBI5988DecodeParam',
);
export interface ChipMBI5988DecodeParam extends t.TypeOf<typeof ChipMBI5988DecodeParam> {
  DecodeChipType?: DecodeTypeEnum;
}
