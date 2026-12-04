import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2126ExtendProperty,
  ChipICND2126ExtendPropertyEncoded,
} from './ChipICND2126ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2126RGBVExtendPropertyBase: t.Type<
  ChipICND2126RGBVExtendPropertyBase,
  ChipICND2126RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2126ExtendProperty, // #1353
      GreenProperty: ChipICND2126ExtendProperty, // #1355
      BlueProperty: ChipICND2126ExtendProperty, // #1357
      VRedProperty: ChipICND2126ExtendProperty, // #1359
      IsUseNewModule: common.Bool, // #1367
      ChipLibVersion: common.UInt8, // #1369
      IsAdvancedMode: common.Bool, // #1371
      PointDetectType: common.UInt8, // #1383
      SetSpecialBit9: common.UInt8, // #1395
      SetSpecialBit7: common.UInt8, // #1409
      FirstDataLen: common.Int32, // #1423
      FirstStartIndex: common.Int32, // #1425
      FirstRegisterAddr: common.Int32, // #1427
      SecondDataLen: common.Int32, // #1429
      SecondStartIndex: common.Int32, // #1431
      SecondRegisterAddr: common.Int32, // #1433
      PointDetectParameter, // #1518
    }),
  ],
  'ChipICND2126RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2126RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICN2126.decompiled.cs:1350
 */
export const ChipICND2126RGBVExtendProperty: t.Type<
  ChipICND2126RGBVExtendProperty,
  ChipICND2126RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2126RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2126RGBVExtendProperty') }),
  ],
  'ChipICND2126RGBVExtendProperty',
);
export interface ChipICND2126RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2126ExtendProperty;
  GreenProperty?: ChipICND2126ExtendProperty;
  BlueProperty?: ChipICND2126ExtendProperty;
  VRedProperty?: ChipICND2126ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  PointDetectType?: number;
  SetSpecialBit9?: number;
  SetSpecialBit7?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipICND2126RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2126ExtendPropertyEncoded;
  GreenProperty?: ChipICND2126ExtendPropertyEncoded;
  BlueProperty?: ChipICND2126ExtendPropertyEncoded;
  VRedProperty?: ChipICND2126ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  PointDetectType?: number;
  SetSpecialBit9?: number;
  SetSpecialBit7?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipICND2126RGBVExtendProperty extends ChipICND2126RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2126RGBVExtendProperty';
}
export interface ChipICND2126RGBVExtendPropertyEncoded extends ChipICND2126RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2126RGBVExtendProperty';
}
