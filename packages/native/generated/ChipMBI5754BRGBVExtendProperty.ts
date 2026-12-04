import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5754BExtendProperty,
  ChipMBI5754BExtendPropertyEncoded,
} from './ChipMBI5754BExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5754BRGBVExtendPropertyBase: t.Type<
  ChipMBI5754BRGBVExtendPropertyBase,
  ChipMBI5754BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipMBI5754BExtendProperty, // #3968
      GreenProperty: ChipMBI5754BExtendProperty, // #3970
      BlueProperty: ChipMBI5754BExtendProperty, // #3972
      VRedProperty: ChipMBI5754BExtendProperty, // #3974
      IsUseNewModule: common.Bool, // #3980
      ChipLibVersion: common.UInt8, // #3982
      IsAdvancedMode: common.Bool, // #3984
      SpecialDataLen: common.Int32, // #3996
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5754BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5754BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754B.decompiled.cs:3965
 */
export const ChipMBI5754BRGBVExtendProperty: t.Type<
  ChipMBI5754BRGBVExtendProperty,
  ChipMBI5754BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5754BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5754BRGBVExtendProperty') }),
  ],
  'ChipMBI5754BRGBVExtendProperty',
);
export interface ChipMBI5754BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5754BExtendProperty;
  GreenProperty?: ChipMBI5754BExtendProperty;
  BlueProperty?: ChipMBI5754BExtendProperty;
  VRedProperty?: ChipMBI5754BExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5754BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5754BExtendPropertyEncoded;
  GreenProperty?: ChipMBI5754BExtendPropertyEncoded;
  BlueProperty?: ChipMBI5754BExtendPropertyEncoded;
  VRedProperty?: ChipMBI5754BExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5754BRGBVExtendProperty extends ChipMBI5754BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5754BRGBVExtendProperty';
}
export interface ChipMBI5754BRGBVExtendPropertyEncoded extends ChipMBI5754BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5754BRGBVExtendProperty';
}
