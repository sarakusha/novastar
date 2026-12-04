import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipRT5938SS_ComExtendProperty,
  ChipRT5938SS_ComExtendPropertyEncoded,
} from './ChipRT5938SS_ComExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5938SS_ComRGBVExtendPropertyBase: t.Type<
  ChipRT5938SS_ComRGBVExtendPropertyBase,
  ChipRT5938SS_ComRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_1,
    }),
    t.partial({
      RedProperty: ChipRT5938SS_ComExtendProperty, // #2265
      GreenProperty: ChipRT5938SS_ComExtendProperty, // #2267
      BlueProperty: ChipRT5938SS_ComExtendProperty, // #2269
      VRedProperty: ChipRT5938SS_ComExtendProperty, // #2271
      IsUseNewModule: common.Bool, // #2279
      IsAdvancedMode: common.Bool, // #2281
      FirstDataLen: common.Int32, // #2297
      FirstStartIndex: common.Int32, // #2299
      FirstRegisterAddr: common.Int32, // #2301
      PointDetectParameter,
    }),
  ],
  'ChipRT5938SS_ComRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5938SS_ComRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5938SS_Common.decompiled.cs:2262
 */
export const ChipRT5938SS_ComRGBVExtendProperty: t.Type<
  ChipRT5938SS_ComRGBVExtendProperty,
  ChipRT5938SS_ComRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5938SS_ComRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5938SS_ComRGBVExtendProperty') }),
  ],
  'ChipRT5938SS_ComRGBVExtendProperty',
);
export interface ChipRT5938SS_ComRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipRT5938SS_ComExtendProperty;
  GreenProperty?: ChipRT5938SS_ComExtendProperty;
  BlueProperty?: ChipRT5938SS_ComExtendProperty;
  VRedProperty?: ChipRT5938SS_ComExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipRT5938SS_ComRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipRT5938SS_ComExtendPropertyEncoded;
  GreenProperty?: ChipRT5938SS_ComExtendPropertyEncoded;
  BlueProperty?: ChipRT5938SS_ComExtendPropertyEncoded;
  VRedProperty?: ChipRT5938SS_ComExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipRT5938SS_ComRGBVExtendProperty extends ChipRT5938SS_ComRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5938SS_ComRGBVExtendProperty';
}
export interface ChipRT5938SS_ComRGBVExtendPropertyEncoded extends ChipRT5938SS_ComRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5938SS_ComRGBVExtendProperty';
}
