import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipRT5965ExtendProperty,
  ChipRT5965ExtendPropertyEncoded,
} from './ChipRT5965ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipRT5965RGBVExtendPropertyBase: t.Type<
  ChipRT5965RGBVExtendPropertyBase,
  ChipRT5965RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipRT5965ExtendProperty, // #1177
      GreenProperty: ChipRT5965ExtendProperty, // #1179
      BlueProperty: ChipRT5965ExtendProperty, // #1181
      VRedProperty: ChipRT5965ExtendProperty, // #1183
      IsUseNewModule: common.Bool, // #1189
      ChipLibVersion: common.UInt8, // #1191
      ScanCount: common.UInt8, // #1193
      SubField: common.UInt8, // #1207
      BitMode: common.Bool, // #1221
      OpenCircuitDetectionEn: common.Bool, // #1235
      IsAdvancedMode: common.Bool, // #1249
      FirstDataLen: common.Int32, // #1342
      FirstStartIndex: common.Int32, // #1344
      FirstRegisterAddr: common.Int32, // #1346
      SecondDataLen: common.Int32, // #1348
      SecondStartIndex: common.Int32, // #1350
      SecondRegisterAddr: common.Int32, // #1352
      ThirdDataLen: common.Int32, // #1354
      ThirdDataStartIndex: common.Int32, // #1356
      ThirdRegisterAddr: common.Int32, // #1358
    }),
  ],
  'ChipRT5965RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipRT5965RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipRT5965.decompiled.cs:1170
 */
export const ChipRT5965RGBVExtendProperty: t.Type<
  ChipRT5965RGBVExtendProperty,
  ChipRT5965RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipRT5965RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipRT5965RGBVExtendProperty') }),
  ],
  'ChipRT5965RGBVExtendProperty',
);
export interface ChipRT5965RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipRT5965ExtendProperty;
  GreenProperty?: ChipRT5965ExtendProperty;
  BlueProperty?: ChipRT5965ExtendProperty;
  VRedProperty?: ChipRT5965ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanCount?: number;
  SubField?: number;
  BitMode?: boolean;
  OpenCircuitDetectionEn?: boolean;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
}
export interface ChipRT5965RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipRT5965ExtendPropertyEncoded;
  GreenProperty?: ChipRT5965ExtendPropertyEncoded;
  BlueProperty?: ChipRT5965ExtendPropertyEncoded;
  VRedProperty?: ChipRT5965ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  ScanCount?: number;
  SubField?: number;
  BitMode?: boolean;
  OpenCircuitDetectionEn?: boolean;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
}
export interface ChipRT5965RGBVExtendProperty extends ChipRT5965RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipRT5965RGBVExtendProperty';
}
export interface ChipRT5965RGBVExtendPropertyEncoded extends ChipRT5965RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipRT5965RGBVExtendProperty';
}
