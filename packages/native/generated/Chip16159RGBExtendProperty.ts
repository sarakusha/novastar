import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip16159ExtendProperty, Chip16159ExtendPropertyEncoded } from './Chip16159ExtendProperty'; // import
import {
  CustomRegExtendPropertyBaseBase,
  CustomRegExtendPropertyBaseBaseEncoded,
} from './CustomRegExtendPropertyBase';
export const Chip16159RGBExtendPropertyBase: t.Type<
  Chip16159RGBExtendPropertyBase,
  Chip16159RGBExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    CustomRegExtendPropertyBaseBase,
    t.type({
      RedRegValueConfigFirst: common.UInt16_32569, // #66181
      GreenRegValueConfigFirst: common.UInt16_32569, // #66194
      BlueRegValueConfigFirst: common.UInt16_32569, // #66207
      VRedRegValueConfigFirst: common.UInt16_32569, // #66220
      RedRegValueConfigSecond: common.UInt16_62465, // #66233
      GreenRegValueConfigSecond: common.UInt16_58369, // #66246
      BlueRegValueConfigSecond: common.UInt16_58369, // #66259
      VRedRegValueConfigSecond: common.UInt16_62465, // #66272
      RedRegValueConfigThird: common.UInt16_30976, // #66285
      GreenRegValueConfigThird: common.UInt16_30976, // #66298
      BlueRegValueConfigThird: common.UInt16_30976, // #66311
      VRedRegValueConfigThird: common.UInt16_30976,
    }),
    t.partial({
      RedProperty: Chip16159ExtendProperty, // #66119
      GreenProperty: Chip16159ExtendProperty, // #66121
      BlueProperty: Chip16159ExtendProperty, // #66123
      VRedProperty: Chip16159ExtendProperty, // #66125
      IsOpenTest: common.Bool, // #66155
      OpenTestGrade: common.UInt8,
    }),
  ],
  'Chip16159RGBExtendPropertyBase',
);
/**
 * Codec for {@link Chip16159RGBExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66118
 */
export const Chip16159RGBExtendProperty: t.Type<
  Chip16159RGBExtendProperty,
  Chip16159RGBExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    Chip16159RGBExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('Chip16159RGBExtendProperty') }),
  ],
  'Chip16159RGBExtendProperty',
);
export interface Chip16159RGBExtendPropertyBase extends CustomRegExtendPropertyBaseBase {
  RedProperty?: Chip16159ExtendProperty;
  GreenProperty?: Chip16159ExtendProperty;
  BlueProperty?: Chip16159ExtendProperty;
  VRedProperty?: Chip16159ExtendProperty;
  IsOpenTest?: boolean;
  OpenTestGrade?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
  RedRegValueConfigSecond: number;
  GreenRegValueConfigSecond: number;
  BlueRegValueConfigSecond: number;
  VRedRegValueConfigSecond: number;
  RedRegValueConfigThird: number;
  GreenRegValueConfigThird: number;
  BlueRegValueConfigThird: number;
  VRedRegValueConfigThird: number;
}
export interface Chip16159RGBExtendPropertyBaseEncoded extends CustomRegExtendPropertyBaseBaseEncoded {
  RedProperty?: Chip16159ExtendPropertyEncoded;
  GreenProperty?: Chip16159ExtendPropertyEncoded;
  BlueProperty?: Chip16159ExtendPropertyEncoded;
  VRedProperty?: Chip16159ExtendPropertyEncoded;
  IsOpenTest?: boolean;
  OpenTestGrade?: number;
  RedRegValueConfigFirst: number;
  GreenRegValueConfigFirst: number;
  BlueRegValueConfigFirst: number;
  VRedRegValueConfigFirst: number;
  RedRegValueConfigSecond: number;
  GreenRegValueConfigSecond: number;
  BlueRegValueConfigSecond: number;
  VRedRegValueConfigSecond: number;
  RedRegValueConfigThird: number;
  GreenRegValueConfigThird: number;
  BlueRegValueConfigThird: number;
  VRedRegValueConfigThird: number;
}
export interface Chip16159RGBExtendProperty extends Chip16159RGBExtendPropertyBase {
  '@_xsi:type'?: 'Chip16159RGBExtendProperty';
}
export interface Chip16159RGBExtendPropertyEncoded extends Chip16159RGBExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip16159RGBExtendProperty';
}
