import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBI5988DecodeParamBase: t.Type<
  ChipMBI5988DecodeParamBase,
  ChipMBI5988DecodeParamBaseEncoded,
  unknown
> = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBI5988.decompiled.cs:686
 */
export const ChipMBI5988DecodeParam: t.Type<
  ChipMBI5988DecodeParam,
  ChipMBI5988DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipMBI5988DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipMBI5988DecodeParam') })],
  'ChipMBI5988DecodeParam',
);
export interface ChipMBI5988DecodeParamBase extends DecodeChipParamBase {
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
export interface ChipMBI5988DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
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
export interface ChipMBI5988DecodeParam extends ChipMBI5988DecodeParamBase {
  '@_xsi:type'?: 'ChipMBI5988DecodeParam';
}
export interface ChipMBI5988DecodeParamEncoded extends ChipMBI5988DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5988DecodeParam';
}
