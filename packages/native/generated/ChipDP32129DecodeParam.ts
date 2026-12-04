import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDP32129DecodeParamBase: t.Type<
  ChipDP32129DecodeParamBase,
  ChipDP32129DecodeParamBaseEncoded,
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
      CouplingEnhanceMode: common.UInt8, // #58
      ShadowEliminationConfig: common.UInt8, // #70
      RowScanMode: common.UInt8, // #82
      ArbitrarilyScanNum: common.UInt8, // #94
    }),
  ],
  'ChipDP32129DecodeParamBase',
);
/**
 * Codec for {@link ChipDP32129DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DP32129.decompiled.cs:37
 */
export const ChipDP32129DecodeParam: t.Type<
  ChipDP32129DecodeParam,
  ChipDP32129DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipDP32129DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipDP32129DecodeParam') })],
  'ChipDP32129DecodeParam',
);
export interface ChipDP32129DecodeParamBase extends DecodeChipParamBase {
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
export interface ChipDP32129DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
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
export interface ChipDP32129DecodeParam extends ChipDP32129DecodeParamBase {
  '@_xsi:type'?: 'ChipDP32129DecodeParam';
}
export interface ChipDP32129DecodeParamEncoded extends ChipDP32129DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipDP32129DecodeParam';
}
