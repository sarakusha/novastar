import * as t from 'io-ts';
import { Chip5152ExtendProperty, Chip5152ExtendPropertyEncoded } from './Chip5152ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5152RGBVExtendPropeyBase: t.Type<
  Chip5152RGBVExtendPropeyBase,
  Chip5152RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: Chip5152ExtendProperty, // #45155
      GreenProperty: Chip5152ExtendProperty, // #45157
      BlueProperty: Chip5152ExtendProperty, // #45159
      VRedProperty: Chip5152ExtendProperty, // #45161
    }),
  ],
  'Chip5152RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5152RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45154
 */
export const Chip5152RGBVExtendPropey: t.Type<
  Chip5152RGBVExtendPropey,
  Chip5152RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5152RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5152RGBVExtendPropey') }),
  ],
  'Chip5152RGBVExtendPropey',
);
export interface Chip5152RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: Chip5152ExtendProperty;
  GreenProperty?: Chip5152ExtendProperty;
  BlueProperty?: Chip5152ExtendProperty;
  VRedProperty?: Chip5152ExtendProperty;
}
export interface Chip5152RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: Chip5152ExtendPropertyEncoded;
  GreenProperty?: Chip5152ExtendPropertyEncoded;
  BlueProperty?: Chip5152ExtendPropertyEncoded;
  VRedProperty?: Chip5152ExtendPropertyEncoded;
}
export interface Chip5152RGBVExtendPropey extends Chip5152RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5152RGBVExtendPropey';
}
export interface Chip5152RGBVExtendPropeyEncoded extends Chip5152RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5152RGBVExtendPropey';
}
