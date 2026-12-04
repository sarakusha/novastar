import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import {
  FirstLineCompensationType,
  FirstLineCompensationTypeEnum,
} from './FirstLineCompensationType'; // import
export const Chip5152ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:42813
 */
export const Chip5152ExtendProperty = t.intersection(
  [Chip5152ExtendPropertyBase, t.partial({ '@_xsi:type': t.literal('Chip5152ExtendProperty') })],
  'Chip5152ExtendProperty',
);
export interface Chip5152ExtendProperty extends t.TypeOf<typeof Chip5152ExtendProperty> {
  FirstLineCompensation?: FirstLineCompensationTypeEnum;
}
