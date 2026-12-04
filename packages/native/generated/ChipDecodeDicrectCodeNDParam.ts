import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipDecodeDicrectCodeNDParamBase: t.Type<
  ChipDecodeDicrectCodeNDParamBase,
  ChipDecodeDicrectCodeNDParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeChipType: DecodeType, // #30
      IsNewDecodeType: common.Bool, // #32
    }),
  ],
  'ChipDecodeDicrectCodeNDParamBase',
);
/**
 * Codec for {@link ChipDecodeDicrectCodeNDParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_DicrectCodeND.decompiled.cs:29
 */
export const ChipDecodeDicrectCodeNDParam: t.Type<
  ChipDecodeDicrectCodeNDParam,
  ChipDecodeDicrectCodeNDParamEncoded,
  unknown
> = t.intersection(
  [
    ChipDecodeDicrectCodeNDParamBase,
    t.partial({ '@_xsi:type': t.literal('ChipDecodeDicrectCodeNDParam') }),
  ],
  'ChipDecodeDicrectCodeNDParam',
);
export interface ChipDecodeDicrectCodeNDParamBase extends DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipDecodeDicrectCodeNDParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
}
export interface ChipDecodeDicrectCodeNDParam extends ChipDecodeDicrectCodeNDParamBase {
  '@_xsi:type'?: 'ChipDecodeDicrectCodeNDParam';
}
export interface ChipDecodeDicrectCodeNDParamEncoded extends ChipDecodeDicrectCodeNDParamBaseEncoded {
  '@_xsi:type'?: 'ChipDecodeDicrectCodeNDParam';
}
