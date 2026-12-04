import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5034BExtendProperty,
  ChipMBI5034BExtendPropertyEncoded,
} from './ChipMBI5034BExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5034BRGBVExtendPropertyBase: t.Type<
  ChipMBI5034BRGBVExtendPropertyBase,
  ChipMBI5034BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI5034BExtendProperty, // #1273
      GreenProperty: ChipMBI5034BExtendProperty, // #1275
      BlueProperty: ChipMBI5034BExtendProperty, // #1277
      VRedProperty: ChipMBI5034BExtendProperty, // #1279
      IsUseNewModule: common.Bool, // #1287
      ChipLibVersion: common.UInt8, // #1289
      IsAdvancedMode: common.Bool, // #1291
      PointDetectType: common.UInt8, // #1303
      FirstDataLen: common.Int32, // #1315
      FirstStartIndex: common.Int32, // #1317
      FirstRegisterAddr: common.Int32, // #1319
      PointDetectParameter, // #1404
    }),
  ],
  'ChipMBI5034BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5034BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5034B.decompiled.cs:1268
 */
export const ChipMBI5034BRGBVExtendProperty: t.Type<
  ChipMBI5034BRGBVExtendProperty,
  ChipMBI5034BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5034BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5034BRGBVExtendProperty') }),
  ],
  'ChipMBI5034BRGBVExtendProperty',
);
export interface ChipMBI5034BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI5034BExtendProperty;
  GreenProperty?: ChipMBI5034BExtendProperty;
  BlueProperty?: ChipMBI5034BExtendProperty;
  VRedProperty?: ChipMBI5034BExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  PointDetectType?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipMBI5034BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI5034BExtendPropertyEncoded;
  GreenProperty?: ChipMBI5034BExtendPropertyEncoded;
  BlueProperty?: ChipMBI5034BExtendPropertyEncoded;
  VRedProperty?: ChipMBI5034BExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  PointDetectType?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipMBI5034BRGBVExtendProperty extends ChipMBI5034BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5034BRGBVExtendProperty';
}
export interface ChipMBI5034BRGBVExtendPropertyEncoded extends ChipMBI5034BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5034BRGBVExtendProperty';
}
