import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipSM5368NDDecodeParamBase: t.Type<
  ChipSM5368NDDecodeParamBase,
  ChipSM5368NDDecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.UInt8_40,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #40
      IsNewDecodeType: common.Bool, // #42
      ShadowEliminationVoltage: common.UInt8, // #44
      RepeatDecodingEnable: common.Bool, // #59
      ShadowEliminationEnhance: common.Bool, // #61
      NumOfICsInSeries: common.UInt8,
    }),
  ],
  'ChipSM5368NDDecodeParamBase',
);
/**
 * Codec for {@link ChipSM5368NDDecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_SM5368ND.decompiled.cs:35
 */
export const ChipSM5368NDDecodeParam: t.Type<
  ChipSM5368NDDecodeParam,
  ChipSM5368NDDecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipSM5368NDDecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipSM5368NDDecodeParam') })],
  'ChipSM5368NDDecodeParam',
);
export interface ChipSM5368NDDecodeParamBase extends DecodeChipParamBase {
  Registor: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
  RepeatDecodingEnable?: boolean;
  ShadowEliminationEnhance?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipSM5368NDDecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  Registor: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  ShadowEliminationVoltage?: number;
  RepeatDecodingEnable?: boolean;
  ShadowEliminationEnhance?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipSM5368NDDecodeParam extends ChipSM5368NDDecodeParamBase {
  '@_xsi:type'?: 'ChipSM5368NDDecodeParam';
}
export interface ChipSM5368NDDecodeParamEncoded extends ChipSM5368NDDecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipSM5368NDDecodeParam';
}
