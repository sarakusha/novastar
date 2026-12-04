import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6565ExtendProperty,
  ChipFM6565ExtendPropertyEncoded,
} from './ChipFM6565ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6565RGBVExtendPropertyBase: t.Type<
  ChipFM6565RGBVExtendPropertyBase,
  ChipFM6565RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_48,
    }),
    t.partial({
      RedProperty: ChipFM6565ExtendProperty, // #1264
      GreenProperty: ChipFM6565ExtendProperty, // #1266
      BlueProperty: ChipFM6565ExtendProperty, // #1268
      VRedProperty: ChipFM6565ExtendProperty, // #1270
      IsAdvancedMode: common.Bool, // #1475
      IsUseNewModule: common.Bool, // #1487
      ChipLibVersion: common.UInt8, // #1489
      SpecialDataLen: common.Int32, // #1491
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipFM6565RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipFM6565RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipFM6565.decompiled.cs:1261
 */
export const ChipFM6565RGBVExtendProperty: t.Type<
  ChipFM6565RGBVExtendProperty,
  ChipFM6565RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6565RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6565RGBVExtendProperty') }),
  ],
  'ChipFM6565RGBVExtendProperty',
);
export interface ChipFM6565RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipFM6565ExtendProperty;
  GreenProperty?: ChipFM6565ExtendProperty;
  BlueProperty?: ChipFM6565ExtendProperty;
  VRedProperty?: ChipFM6565ExtendProperty;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipFM6565RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipFM6565ExtendPropertyEncoded;
  GreenProperty?: ChipFM6565ExtendPropertyEncoded;
  BlueProperty?: ChipFM6565ExtendPropertyEncoded;
  VRedProperty?: ChipFM6565ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipFM6565RGBVExtendProperty extends ChipFM6565RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipFM6565RGBVExtendProperty';
}
export interface ChipFM6565RGBVExtendPropertyEncoded extends ChipFM6565RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6565RGBVExtendProperty';
}
