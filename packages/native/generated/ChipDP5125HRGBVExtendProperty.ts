import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP5125HExtendProperty,
  ChipDP5125HExtendPropertyEncoded,
} from './ChipDP5125HExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP5125HRGBVExtendPropertyBase: t.Type<
  ChipDP5125HRGBVExtendPropertyBase,
  ChipDP5125HRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_1,
    }),
    t.partial({
      RedProperty: ChipDP5125HExtendProperty, // #101
      GreenProperty: ChipDP5125HExtendProperty, // #103
      BlueProperty: ChipDP5125HExtendProperty, // #105
      VRedProperty: ChipDP5125HExtendProperty, // #109
      IsUseNewModule: common.Bool, // #115
      ChipLibVersion: common.UInt8, // #117
      IsAdvancedMode: common.Bool, // #119
      IsDoubleChip: common.Bool, // #135
      SpecialDataLen: common.Int32, // #147
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipDP5125HRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP5125HRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP5125H.decompiled.cs:96
 */
export const ChipDP5125HRGBVExtendProperty: t.Type<
  ChipDP5125HRGBVExtendProperty,
  ChipDP5125HRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP5125HRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP5125HRGBVExtendProperty') }),
  ],
  'ChipDP5125HRGBVExtendProperty',
);
export interface ChipDP5125HRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP5125HExtendProperty;
  GreenProperty?: ChipDP5125HExtendProperty;
  BlueProperty?: ChipDP5125HExtendProperty;
  VRedProperty?: ChipDP5125HExtendProperty;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  IsDoubleChip?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipDP5125HRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP5125HExtendPropertyEncoded;
  GreenProperty?: ChipDP5125HExtendPropertyEncoded;
  BlueProperty?: ChipDP5125HExtendPropertyEncoded;
  VRedProperty?: ChipDP5125HExtendPropertyEncoded;
  REG_LENGTH: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  IsDoubleChip?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipDP5125HRGBVExtendProperty extends ChipDP5125HRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP5125HRGBVExtendProperty';
}
export interface ChipDP5125HRGBVExtendPropertyEncoded extends ChipDP5125HRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP5125HRGBVExtendProperty';
}
