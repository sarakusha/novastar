import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  FirstLineCompensationType,
  FirstLineCompensationTypeEnum,
} from './FirstLineCompensationType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5152ExtendPropertyBase: t.Type<
  Chip5152ExtendPropertyBase,
  Chip5152ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      IsAdvancedMode: common.Bool, // #45232
      RedRegValueConfigFirst: common.UInt16, // #45245
      GreenRegValueConfigFirst: common.UInt16, // #45258
      BlueRegValueConfigFirst: common.UInt16, // #45271
      VRedRegValueConfigFirst: common.UInt16, // #45284
      RedRegValueConfigSecond: common.UInt16, // #45297
      GreenRegValueConfigSecond: common.UInt16, // #45310
      BlueRegValueConfigSecond: common.UInt16, // #45323
      VRedRegValueConfigSecond: common.UInt16, // #45336
      LowGrayCompensate1En: common.Bool, // #45349
      LowGrayCompensate2En: common.Bool, // #45362
      FirstLineCompensation: FirstLineCompensationType, // #45375
      EliminationGhost: common.UInt8, // #45388
    }),
  ],
  'Chip5152ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5152ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45205
 */
export const Chip5152ExtendProperty: t.Type<
  Chip5152ExtendProperty,
  Chip5152ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [Chip5152ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5152ExtendProperty') })],
  'Chip5152ExtendProperty',
);
export interface Chip5152ExtendPropertyBase extends ChipBaseExtendPropey {
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
  LowGrayCompensate1En?: boolean;
  LowGrayCompensate2En?: boolean;
  FirstLineCompensation?: FirstLineCompensationTypeEnum;
  EliminationGhost?: number;
}
export interface Chip5152ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsAdvancedMode?: boolean;
  RedRegValueConfigFirst?: number;
  GreenRegValueConfigFirst?: number;
  BlueRegValueConfigFirst?: number;
  VRedRegValueConfigFirst?: number;
  RedRegValueConfigSecond?: number;
  GreenRegValueConfigSecond?: number;
  BlueRegValueConfigSecond?: number;
  VRedRegValueConfigSecond?: number;
  LowGrayCompensate1En?: boolean;
  LowGrayCompensate2En?: boolean;
  FirstLineCompensation?: keyof typeof FirstLineCompensationTypeEnum;
  EliminationGhost?: number;
}
export interface Chip5152ExtendProperty extends Chip5152ExtendPropertyBase {
  '@_xsi:type'?: 'Chip5152ExtendProperty';
}
export interface Chip5152ExtendPropertyEncoded extends Chip5152ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip5152ExtendProperty';
}
