import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipFM7519DecodeParamBase: t.Type<
  ChipFM7519DecodeParamBase,
  ChipFM7519DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_10,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #39
      IsNewDecodeType: common.Bool, // #51
      BlankVoltage: common.UInt8, // #53
      BlankMoudle: common.UInt8, // #65
      ShadowEliminationEnhancedEnable: common.Bool,
    }),
  ],
  'ChipFM7519DecodeParamBase',
);
/**
 * Codec for {@link ChipFM7519DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_FM7519.decompiled.cs:38
 */
export const ChipFM7519DecodeParam: t.Type<
  ChipFM7519DecodeParam,
  ChipFM7519DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipFM7519DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipFM7519DecodeParam') })],
  'ChipFM7519DecodeParam',
);
export interface ChipFM7519DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  ShadowEliminationEnhancedEnable?: boolean;
}
export interface ChipFM7519DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  ShadowEliminationEnhancedEnable?: boolean;
}
export interface ChipFM7519DecodeParam extends ChipFM7519DecodeParamBase {
  '@_xsi:type'?: 'ChipFM7519DecodeParam';
}
export interface ChipFM7519DecodeParamEncoded extends ChipFM7519DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipFM7519DecodeParam';
}
