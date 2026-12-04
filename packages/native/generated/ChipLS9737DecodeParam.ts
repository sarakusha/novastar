import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipLS9737DecodeRegistor } from './ChipLS9737DecodeRegistor'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipLS9737DecodeParamBase: t.Type<
  ChipLS9737DecodeParamBase,
  ChipLS9737DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      REG_LEN: common.Int32_21, // #824
      RegistorList: common.XMLArray(ChipLS9737DecodeRegistor, 'ChipLS9737DecodeRegistor'), // #862
      FirstLineEliminationCompsention: common.UInt8_5,
    }),
    t.partial({
      DecodeChipType: DecodeType, // #814
      IsNewDecodeType: common.Bool, // #826
      EliminationVoltage: common.UInt8, // #838
      ScanCount: common.UInt8, // #877
      SpecialDataLen: common.Int32, // #889
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipLS9737DecodeParamBase',
);
/**
 * Codec for {@link ChipLS9737DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_LS9737.decompiled.cs:803
 */
export const ChipLS9737DecodeParam: t.Type<
  ChipLS9737DecodeParam,
  ChipLS9737DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipLS9737DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipLS9737DecodeParam') })],
  'ChipLS9737DecodeParam',
);
export interface ChipLS9737DecodeParamBase extends DecodeChipParamBase {
  REG_LEN: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  RegistorList: ChipLS9737DecodeRegistor[];
  EliminationVoltage?: number;
  ScanCount?: number;
  FirstLineEliminationCompsention: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipLS9737DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  REG_LEN: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  RegistorList: t.OutputOf<typeof ChipLS9737DecodeRegistor>[];
  EliminationVoltage?: number;
  ScanCount?: number;
  FirstLineEliminationCompsention: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipLS9737DecodeParam extends ChipLS9737DecodeParamBase {
  '@_xsi:type'?: 'ChipLS9737DecodeParam';
}
export interface ChipLS9737DecodeParamEncoded extends ChipLS9737DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipLS9737DecodeParam';
}
