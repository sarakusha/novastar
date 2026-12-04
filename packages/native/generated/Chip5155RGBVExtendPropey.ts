import * as t from 'io-ts';
import { Chip5155ExtendProperty, Chip5155ExtendPropertyEncoded } from './Chip5155ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5155RGBVExtendPropeyBase: t.Type<
  Chip5155RGBVExtendPropeyBase,
  Chip5155RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: Chip5155ExtendProperty, // #56563
      GreenProperty: Chip5155ExtendProperty, // #56565
      BlueProperty: Chip5155ExtendProperty, // #56567
      VRedProperty: Chip5155ExtendProperty, // #56569
    }),
  ],
  'Chip5155RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5155RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:56561
 */
export const Chip5155RGBVExtendPropey: t.Type<
  Chip5155RGBVExtendPropey,
  Chip5155RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5155RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5155RGBVExtendPropey') }),
  ],
  'Chip5155RGBVExtendPropey',
);
export interface Chip5155RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: Chip5155ExtendProperty;
  GreenProperty?: Chip5155ExtendProperty;
  BlueProperty?: Chip5155ExtendProperty;
  VRedProperty?: Chip5155ExtendProperty;
}
export interface Chip5155RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: Chip5155ExtendPropertyEncoded;
  GreenProperty?: Chip5155ExtendPropertyEncoded;
  BlueProperty?: Chip5155ExtendPropertyEncoded;
  VRedProperty?: Chip5155ExtendPropertyEncoded;
}
export interface Chip5155RGBVExtendPropey extends Chip5155RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5155RGBVExtendPropey';
}
export interface Chip5155RGBVExtendPropeyEncoded extends Chip5155RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5155RGBVExtendPropey';
}
