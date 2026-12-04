import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
/**
 * Codec for interface {@link DecodeChipParamBase}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:33285
 */
export const DecodeChipParamBase: t.Type<DecodeChipParamBase, DecodeChipParamBaseEncoded, unknown> =
  t.partial(
    {
      DecodeChipType: DecodeType, // #33290
      IsNewDecodeType: common.Bool, // #33292
      BlankUnitNumPerScan: common.Int32, // #33294
      RowChangePoint: common.Int32, // #33296
      CtrEndPoint: common.Int32, // #33298
    },
    'DecodeChipParamBase',
  );
export interface DecodeChipParamBase {
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankUnitNumPerScan?: number;
  RowChangePoint?: number;
  CtrEndPoint?: number;
}
export interface DecodeChipParamBaseEncoded {
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  BlankUnitNumPerScan?: number;
  RowChangePoint?: number;
  CtrEndPoint?: number;
}
