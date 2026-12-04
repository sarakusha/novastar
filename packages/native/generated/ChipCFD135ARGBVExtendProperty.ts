import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD135AExtendProperty,
  ChipCFD135AExtendPropertyEncoded,
} from './ChipCFD135AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD135ARGBVExtendPropertyBase: t.Type<
  ChipCFD135ARGBVExtendPropertyBase,
  ChipCFD135ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD135AExtendProperty, // #2331
      GreenProperty: ChipCFD135AExtendProperty, // #2333
      BlueProperty: ChipCFD135AExtendProperty, // #2335
      VRedProperty: ChipCFD135AExtendProperty, // #2337
      IsAdvancedMode: common.Bool, // #2341
      IsUseNewModule: common.Bool, // #2353
      ChipLibVersion: common.UInt8, // #2355
      FirstDataLen: common.Int32, // #2357
      FirstStartIndex: common.Int32, // #2359
      FirstRegisterAddr: common.Int32, // #2361
    }),
  ],
  'ChipCFD135ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD135ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD135A.decompiled.cs:2328
 */
export const ChipCFD135ARGBVExtendProperty: t.Type<
  ChipCFD135ARGBVExtendProperty,
  ChipCFD135ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD135ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD135ARGBVExtendProperty') }),
  ],
  'ChipCFD135ARGBVExtendProperty',
);
export interface ChipCFD135ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD135AExtendProperty;
  GreenProperty?: ChipCFD135AExtendProperty;
  BlueProperty?: ChipCFD135AExtendProperty;
  VRedProperty?: ChipCFD135AExtendProperty;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipCFD135ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD135AExtendPropertyEncoded;
  GreenProperty?: ChipCFD135AExtendPropertyEncoded;
  BlueProperty?: ChipCFD135AExtendPropertyEncoded;
  VRedProperty?: ChipCFD135AExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipCFD135ARGBVExtendProperty extends ChipCFD135ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD135ARGBVExtendProperty';
}
export interface ChipCFD135ARGBVExtendPropertyEncoded extends ChipCFD135ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD135ARGBVExtendProperty';
}
