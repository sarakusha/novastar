import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip16159ExtendProperty } from './Chip16159ExtendProperty'; // import
/**
 * Codec for interface {@link Chip16159RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63726
 */
export const Chip16159RGBExtendProperty = t.intersection(
  [
    t.type({
      RedRegValueConfigFirst: common.UInt16_32569, // #63790
      GreenRegValueConfigFirst: common.UInt16_32569, // #63803
      BlueRegValueConfigFirst: common.UInt16_32569, // #63816
      VRedRegValueConfigFirst: common.UInt16_32569, // #63829
      RedRegValueConfigSecond: common.UInt16_62465, // #63842
      GreenRegValueConfigSecond: common.UInt16_58369, // #63855
      BlueRegValueConfigSecond: common.UInt16_58369, // #63868
      VRedRegValueConfigSecond: common.UInt16_62465, // #63881
      RedRegValueConfigThird: common.UInt16_30976, // #63894
      GreenRegValueConfigThird: common.UInt16_30976, // #63907
      BlueRegValueConfigThird: common.UInt16_30976, // #63920
      VRedRegValueConfigThird: common.UInt16_30976,
    }),
    t.partial({
      RedProperty: Chip16159ExtendProperty, // #63728
      GreenProperty: Chip16159ExtendProperty, // #63730
      BlueProperty: Chip16159ExtendProperty, // #63732
      VRedProperty: Chip16159ExtendProperty, // #63734
      IsOpenTest: common.Bool, // #63764
      OpenTestGrade: common.UInt8,
    }),
  ],
  'Chip16159RGBExtendProperty',
);
export interface Chip16159RGBExtendProperty extends t.TypeOf<typeof Chip16159RGBExtendProperty> {
  RedProperty?: Chip16159ExtendProperty;
  GreenProperty?: Chip16159ExtendProperty;
  BlueProperty?: Chip16159ExtendProperty;
  VRedProperty?: Chip16159ExtendProperty;
}
