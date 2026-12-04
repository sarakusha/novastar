import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2100ExtendProperty,
  ChipICND2100ExtendPropertyEncoded,
} from './ChipICND2100ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2100RGBVExtendPropertyBase: t.Type<
  ChipICND2100RGBVExtendPropertyBase,
  ChipICND2100RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2100ExtendProperty, // #1355
      GreenProperty: ChipICND2100ExtendProperty, // #1357
      BlueProperty: ChipICND2100ExtendProperty, // #1359
      VRedProperty: ChipICND2100ExtendProperty, // #1361
      ChipLibVersion: common.UInt8, // #1413
      IsUseNewModule: common.Bool, // #1415
      ShifNum: common.Int32, // #1417
      IsSupportGhostClear: common.Bool, // #1507
      FirstDataLen: common.Int32, // #1594
      FirstStartIndex: common.Int32, // #1603
    }),
  ],
  'ChipICND2100RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2100RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2100.decompiled.cs:1346
 */
export const ChipICND2100RGBVExtendProperty: t.Type<
  ChipICND2100RGBVExtendProperty,
  ChipICND2100RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2100RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2100RGBVExtendProperty') }),
  ],
  'ChipICND2100RGBVExtendProperty',
);
export interface ChipICND2100RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2100ExtendProperty;
  GreenProperty?: ChipICND2100ExtendProperty;
  BlueProperty?: ChipICND2100ExtendProperty;
  VRedProperty?: ChipICND2100ExtendProperty;
  ChipLibVersion?: number;
  IsUseNewModule?: boolean;
  ShifNum?: number;
  IsSupportGhostClear?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
}
export interface ChipICND2100RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2100ExtendPropertyEncoded;
  GreenProperty?: ChipICND2100ExtendPropertyEncoded;
  BlueProperty?: ChipICND2100ExtendPropertyEncoded;
  VRedProperty?: ChipICND2100ExtendPropertyEncoded;
  ChipLibVersion?: number;
  IsUseNewModule?: boolean;
  ShifNum?: number;
  IsSupportGhostClear?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
}
export interface ChipICND2100RGBVExtendProperty extends ChipICND2100RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2100RGBVExtendProperty';
}
export interface ChipICND2100RGBVExtendPropertyEncoded extends ChipICND2100RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2100RGBVExtendProperty';
}
