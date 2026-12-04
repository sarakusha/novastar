import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipMBS7986DecodeParamBase: t.Type<
  ChipMBS7986DecodeParamBase,
  ChipMBS7986DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      Registor: common.withDefault(common.UInt8, 117), // #53
      RegistorHigh: common.withDefault(common.UInt8, 44),
    }),
    t.partial({
      DecodeChipType: DecodeType, // #41
      IsNewDecodeType: common.Bool, // #55
      GhostEliminationLevelCloseTime: common.UInt8, // #57
      GhostLevelSustainEn: common.Bool, // #70
      OvertemperatureProtectionEn: common.Bool, // #83
      ConstantCurrentSwitchEn: common.Bool, // #96
      SelectionOfConstantCurrentCapability: common.UInt8, // #109
      BlankVoltage: common.UInt8, // #122
      BlankMoudle: common.UInt8, // #135
      ShadowEliminationEnhancedEnable: common.Bool, // #148
      RepeatDecodingEnable: common.Bool, // #161
      NumOfICsInSeries: common.UInt8,
    }),
  ],
  'ChipMBS7986DecodeParamBase',
);
/**
 * Codec for {@link ChipMBS7986DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_MBS7986.decompiled.cs:38
 */
export const ChipMBS7986DecodeParam: t.Type<
  ChipMBS7986DecodeParam,
  ChipMBS7986DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipMBS7986DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipMBS7986DecodeParam') })],
  'ChipMBS7986DecodeParam',
);
export interface ChipMBS7986DecodeParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  RegistorHigh: number;
  GhostEliminationLevelCloseTime?: number;
  GhostLevelSustainEn?: boolean;
  OvertemperatureProtectionEn?: boolean;
  ConstantCurrentSwitchEn?: boolean;
  SelectionOfConstantCurrentCapability?: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  ShadowEliminationEnhancedEnable?: boolean;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipMBS7986DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  Registor: number;
  RegistorHigh: number;
  GhostEliminationLevelCloseTime?: number;
  GhostLevelSustainEn?: boolean;
  OvertemperatureProtectionEn?: boolean;
  ConstantCurrentSwitchEn?: boolean;
  SelectionOfConstantCurrentCapability?: number;
  BlankVoltage?: number;
  BlankMoudle?: number;
  ShadowEliminationEnhancedEnable?: boolean;
  RepeatDecodingEnable?: boolean;
  NumOfICsInSeries?: number;
}
export interface ChipMBS7986DecodeParam extends ChipMBS7986DecodeParamBase {
  '@_xsi:type'?: 'ChipMBS7986DecodeParam';
}
export interface ChipMBS7986DecodeParamEncoded extends ChipMBS7986DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipMBS7986DecodeParam';
}
