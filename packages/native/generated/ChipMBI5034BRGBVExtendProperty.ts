import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5034BExtendProperty } from './ChipMBI5034BExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
export const ChipMBI5034BRGBVExtendPropertyBase = t.intersection(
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
export const ChipMBI5034BRGBVExtendProperty = t.intersection(
  [
    ChipMBI5034BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5034BRGBVExtendProperty') }),
  ],
  'ChipMBI5034BRGBVExtendProperty',
);
export interface ChipMBI5034BRGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5034BRGBVExtendProperty
> {
  RedProperty?: ChipMBI5034BExtendProperty;
  GreenProperty?: ChipMBI5034BExtendProperty;
  BlueProperty?: ChipMBI5034BExtendProperty;
  VRedProperty?: ChipMBI5034BExtendProperty;
  PointDetectParameter?: PointDetectParameter;
}
