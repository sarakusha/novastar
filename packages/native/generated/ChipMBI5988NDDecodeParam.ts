import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBI5988NDDecodeParamBase: t.Type<
  ChipMBI5988NDDecodeParamBase,
  ChipMBI5988NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #670
      IsNewDecodeType: common.Bool, // #680
      FirstRegValue: common.UInt16, // #682
      SecondRegValue: common.UInt16, // #684
      ThirdRegValue: common.UInt16, // #686
      FourthRegValue: common.UInt16, // #688
      MY5988ICNumber: common.UInt16, // #690
      EliminateShortCircuit: common.Bool, // #692
      EliminateShortCircuitLevel: common.UInt8, // #705
      Overheating: common.Bool, // #718
      ICNumber: common.Int32, // #731
      ICNumberEn: common.Bool, // #744
    }),
  ],
  'ChipMBI5988NDDecodeParamBase',
);
/**
 * Codec for {@link ChipMBI5988NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5988ND.decompiled.cs:667
 */
export const ChipMBI5988NDDecodeParam: t.Type<
  ChipMBI5988NDDecodeParam,
  ChipMBI5988NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5988NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5988NDDecodeParam') }),
  ],
  'ChipMBI5988NDDecodeParam',
);
export interface ChipMBI5988NDDecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  MY5988ICNumber?: number;
  EliminateShortCircuit?: boolean;
  EliminateShortCircuitLevel?: number;
  Overheating?: boolean;
  ICNumber?: number;
  ICNumberEn?: boolean;
}
export interface ChipMBI5988NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  FirstRegValue?: number;
  SecondRegValue?: number;
  ThirdRegValue?: number;
  FourthRegValue?: number;
  MY5988ICNumber?: number;
  EliminateShortCircuit?: boolean;
  EliminateShortCircuitLevel?: number;
  Overheating?: boolean;
  ICNumber?: number;
  ICNumberEn?: boolean;
}
export interface ChipMBI5988NDDecodeParam extends ChipMBI5988NDDecodeParamBase {
  '@_xsi:type'?: 'ChipMBI5988NDDecodeParam';
}
export interface ChipMBI5988NDDecodeParamEncoded extends ChipMBI5988NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5988NDDecodeParam';
}
