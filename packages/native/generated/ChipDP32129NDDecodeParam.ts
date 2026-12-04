import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32129NDDecodeParamBase: t.Type<
  ChipDP32129NDDecodeParamBase,
  ChipDP32129NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      RegByteOne: common.UInt8, // #38
      RegByteTwo: common.UInt8, // #40
      DecodeChipType: DecodeType, // #42
      IsNewDecodeType: common.Bool, // #44
      OpenDetectionEnhancedMode: common.UInt8, // #46
      CouplingEnhanceMode: common.UInt8, // #60
      ShadowEliminationConfig: common.UInt8, // #74
      RowScanMode: common.UInt8, // #88
      ArbitrarilyScanNum: common.UInt8, // #100
    }),
  ],
  'ChipDP32129NDDecodeParamBase',
);
/**
 * Codec for {@link ChipDP32129NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32129ND.decompiled.cs:35
 */
export const ChipDP32129NDDecodeParam: t.Type<
  ChipDP32129NDDecodeParam,
  ChipDP32129NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [
    ChipDP32129NDDecodeParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP32129NDDecodeParam') }),
  ],
  'ChipDP32129NDDecodeParam',
);
export interface ChipDP32129NDDecodeParamBase extends DecodeChipParamBase {
  RegByteOne?: number;
  RegByteTwo?: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  OpenDetectionEnhancedMode?: number;
  CouplingEnhanceMode?: number;
  ShadowEliminationConfig?: number;
  RowScanMode?: number;
  ArbitrarilyScanNum?: number;
}
export interface ChipDP32129NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  RegByteOne?: number;
  RegByteTwo?: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  OpenDetectionEnhancedMode?: number;
  CouplingEnhanceMode?: number;
  ShadowEliminationConfig?: number;
  RowScanMode?: number;
  ArbitrarilyScanNum?: number;
}
export interface ChipDP32129NDDecodeParam extends ChipDP32129NDDecodeParamBase {
  '@_xsi:type'?: 'ChipDP32129NDDecodeParam';
}
export interface ChipDP32129NDDecodeParamEncoded extends ChipDP32129NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32129NDDecodeParam';
}
