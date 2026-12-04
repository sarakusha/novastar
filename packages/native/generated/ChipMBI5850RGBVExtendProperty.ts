import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipMBI5850CustomExtendProperty } from './ChipMBI5850CustomExtendProperty'; // import
import { ChipMBI5850ExtendProperty } from './ChipMBI5850ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5850RGBVExtendPropertyBase: t.Type<
  ChipMBI5850RGBVExtendPropertyBase,
  ChipMBI5850RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      ChipMBI5850ExtendProperty, // #285
      ChipMBI5850CustomExtendProperty, // #287
      IsUseNewModule: common.Bool, // #306
      SpecialDataLen: common.Int32, // #308
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5850RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5850RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5850.decompiled.cs:284
 */
export const ChipMBI5850RGBVExtendProperty: t.Type<
  ChipMBI5850RGBVExtendProperty,
  ChipMBI5850RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5850RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5850RGBVExtendProperty') }),
  ],
  'ChipMBI5850RGBVExtendProperty',
);
export interface ChipMBI5850RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  ChipMBI5850ExtendProperty?: ChipMBI5850ExtendProperty;
  ChipMBI5850CustomExtendProperty?: ChipMBI5850CustomExtendProperty;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsAdvancedMode: boolean;
}
export interface ChipMBI5850RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  ChipMBI5850ExtendProperty?: t.OutputOf<typeof ChipMBI5850ExtendProperty>;
  ChipMBI5850CustomExtendProperty?: t.OutputOf<typeof ChipMBI5850CustomExtendProperty>;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  IsAdvancedMode: boolean;
}
export interface ChipMBI5850RGBVExtendProperty extends ChipMBI5850RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5850RGBVExtendProperty';
}
export interface ChipMBI5850RGBVExtendPropertyEncoded extends ChipMBI5850RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5850RGBVExtendProperty';
}
