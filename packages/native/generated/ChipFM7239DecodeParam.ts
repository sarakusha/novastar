import * as t from 'io-ts';
import * as common from '../lib/common';
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { DecodeChipParamBase, DecodeChipParamBaseEncoded } from './DecodeChipParamBase';
export const ChipFM7239DecodeParamBase: t.Type<
  ChipFM7239DecodeParamBase,
  ChipFM7239DecodeParamBaseEncoded,
  unknown
> = t.intersection(
  [
    DecodeChipParamBase,
    t.partial({
      DecodeParamScan: common.Int32, // #49
      Registor_D0: common.UInt16, // #51
      Registor_D1: common.UInt16, // #53
      Registor_D2: common.UInt16, // #55
      Registor_D3: common.UInt16, // #57
      Registor_D4: common.UInt16, // #59
      Registor_D5: common.UInt16, // #61
      Registor_D6: common.UInt16, // #63
      Registor_D7: common.UInt16, // #65
      DecodeChipType: DecodeType, // #67
      IsNewDecodeType: common.Bool, // #77
      LineBlankPattern: common.UInt8, // #79
      LinePullDownVoltage: common.UInt8, // #91
      LinePullUpVoltage: common.UInt8, // #103
      LinePullDownPattern: common.UInt8, // #115
      LineChannelOutputPattern: common.UInt8, // #153
      LineRisingEdgeSlower: common.UInt8, // #165
      OpenOCP: common.Bool, // #203
      BlankTime: common.UInt8, // #215
      StartScan4: common.UInt8, // #227
      StartScan3: common.UInt8, // #259
      StartScan2: common.UInt8, // #287
      StartScan1: common.UInt8, // #315
      SpecialDataLen: common.Int32, // #328
      SpecialRegisterAddr: common.UInt32, // #330
    }),
  ],
  'ChipFM7239DecodeParamBase',
);
/**
 * Codec for {@link ChipFM7239DecodeParam}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DecodeChip_FM7239.decompiled.cs:38
 */
export const ChipFM7239DecodeParam: t.Type<
  ChipFM7239DecodeParam,
  ChipFM7239DecodeParamEncoded,
  unknown
> = t.intersection(
  [ChipFM7239DecodeParamBase, t.partial({ '@_xsi:type': t.literal('ChipFM7239DecodeParam') })],
  'ChipFM7239DecodeParam',
);
export interface ChipFM7239DecodeParamBase extends DecodeChipParamBase {
  DecodeParamScan?: number;
  Registor_D0?: number;
  Registor_D1?: number;
  Registor_D2?: number;
  Registor_D3?: number;
  Registor_D4?: number;
  Registor_D5?: number;
  Registor_D6?: number;
  Registor_D7?: number;
  DecodeChipType?: DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  LineBlankPattern?: number;
  LinePullDownVoltage?: number;
  LinePullUpVoltage?: number;
  LinePullDownPattern?: number;
  LineChannelOutputPattern?: number;
  LineRisingEdgeSlower?: number;
  OpenOCP?: boolean;
  BlankTime?: number;
  StartScan4?: number;
  StartScan3?: number;
  StartScan2?: number;
  StartScan1?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipFM7239DecodeParamBaseEncoded extends DecodeChipParamBaseEncoded {
  DecodeParamScan?: number;
  Registor_D0?: number;
  Registor_D1?: number;
  Registor_D2?: number;
  Registor_D3?: number;
  Registor_D4?: number;
  Registor_D5?: number;
  Registor_D6?: number;
  Registor_D7?: number;
  DecodeChipType?: keyof typeof DecodeTypeEnum;
  IsNewDecodeType?: boolean;
  LineBlankPattern?: number;
  LinePullDownVoltage?: number;
  LinePullUpVoltage?: number;
  LinePullDownPattern?: number;
  LineChannelOutputPattern?: number;
  LineRisingEdgeSlower?: number;
  OpenOCP?: boolean;
  BlankTime?: number;
  StartScan4?: number;
  StartScan3?: number;
  StartScan2?: number;
  StartScan1?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipFM7239DecodeParam extends ChipFM7239DecodeParamBase {
  '@_xsi:type'?: 'ChipFM7239DecodeParam';
}
export interface ChipFM7239DecodeParamEncoded extends ChipFM7239DecodeParamBaseEncoded {
  '@_xsi:type'?: 'ChipFM7239DecodeParam';
}
