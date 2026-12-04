import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipLS9735DecodeRegistor } from './ChipLS9735DecodeRegistor'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipLS9735DecodeParamBase: t.Type<
  ChipLS9735DecodeParamBase,
  ChipLS9735DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.type({
      REG_LEN: common.Int32_21, // #693
      RegistorList: common.XMLArray(ChipLS9735DecodeRegistor, 'ChipLS9735DecodeRegistor'),
    }),
    t.partial({
      DecodeChipType: DecodeType, // #691
      IsNewDecodeType: common.Bool, // #695
      EliminationVoltage: common.UInt8, // #707
      LineBlankingClamp: common.UInt8, // #731
      LineBlankingPotential: common.UInt8, // #746
      SpecialDataLen: common.Int32, // #761
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipLS9735DecodeParamBase',
);
/**
 * Codec for {@link ChipLS9735DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_LS9735.decompiled.cs:686
 */
export const ChipLS9735DecodeParam: t.Type<
  ChipLS9735DecodeParam,
  ChipLS9735DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipLS9735DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipLS9735DecodeParam') })],
  'ChipLS9735DecodeParam',
);
export interface ChipLS9735DecodeParamBase extends DecodeChipParamBase {
  REG_LEN: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  RegistorList: ChipLS9735DecodeRegistor[];
  EliminationVoltage?: number;
  LineBlankingClamp?: number;
  LineBlankingPotential?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipLS9735DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  REG_LEN: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  RegistorList: t.OutputOf<typeof ChipLS9735DecodeRegistor>[];
  EliminationVoltage?: number;
  LineBlankingClamp?: number;
  LineBlankingPotential?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipLS9735DecodeParam extends ChipLS9735DecodeParamBase {
  '@_xsi:type'?: 'ChipLS9735DecodeParam';
}
export interface ChipLS9735DecodeParamEncoded extends ChipLS9735DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipLS9735DecodeParam';
}
