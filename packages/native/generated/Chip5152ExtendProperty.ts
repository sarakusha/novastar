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
      IsAdvancedMode: common.Bool, // #42841
      RedRegValueConfigFirst: common.UInt16, // #42854
      GreenRegValueConfigFirst: common.UInt16, // #42867
      BlueRegValueConfigFirst: common.UInt16, // #42880
      VRedRegValueConfigFirst: common.UInt16, // #42893
      RedRegValueConfigSecond: common.UInt16, // #42906
      GreenRegValueConfigSecond: common.UInt16, // #42919
      BlueRegValueConfigSecond: common.UInt16, // #42932
      VRedRegValueConfigSecond: common.UInt16, // #42945
      LowGrayCompensate1En: common.Bool, // #42958
      LowGrayCompensate2En: common.Bool, // #42971
      FirstLineCompensation: FirstLineCompensationType, // #42984
      EliminationGhost: common.UInt8, // #42997
    }),
  ],
  'Chip5152ExtendPropertyBase',
);
/**
 * Codec for {@link Chip5152ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:42814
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
