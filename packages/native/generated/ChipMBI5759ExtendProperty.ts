import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5759CustomExtendProperty,
  ChipMBI5759CustomExtendPropertyEncoded,
} from './ChipMBI5759CustomExtendProperty'; // import
import {
  ChipMBI5759GRGBExtendProperty,
  ChipMBI5759GRGBExtendPropertyEncoded,
} from './ChipMBI5759GRGBExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5759ExtendPropertyBase: t.Type<
  ChipMBI5759ExtendPropertyBase,
  ChipMBI5759ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      GRGBExtendProperty: ChipMBI5759GRGBExtendProperty, // #1515
      CustomExtendProperty: ChipMBI5759CustomExtendProperty, // #1517
      IsUseNewModule: common.Bool, // #1525
      ChipLibVersion: common.UInt8, // #1529
      SpecialDataLen: common.Int32, // #1541
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5759ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759.decompiled.cs:1514
 */
export const ChipMBI5759ExtendProperty: t.Type<
  ChipMBI5759ExtendProperty,
  ChipMBI5759ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5759ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759ExtendProperty') }),
  ],
  'ChipMBI5759ExtendProperty',
);
export interface ChipMBI5759ExtendPropertyBase extends ChipBaseExtendPropey {
  GRGBExtendProperty?: ChipMBI5759GRGBExtendProperty;
  CustomExtendProperty?: ChipMBI5759CustomExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5759ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  GRGBExtendProperty?: ChipMBI5759GRGBExtendPropertyEncoded;
  CustomExtendProperty?: ChipMBI5759CustomExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5759ExtendProperty extends ChipMBI5759ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5759ExtendProperty';
}
export interface ChipMBI5759ExtendPropertyEncoded extends ChipMBI5759ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5759ExtendProperty';
}
