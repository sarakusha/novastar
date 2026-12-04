import * as t from 'io-ts';
import { Chip5153ExtendProperty, Chip5153ExtendPropertyEncoded } from './Chip5153ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5153RGBVExtendPropeyBase: t.Type<
  Chip5153RGBVExtendPropeyBase,
  Chip5153RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: Chip5153ExtendProperty, // #45683
      GreenProperty: Chip5153ExtendProperty, // #45685
      BlueProperty: Chip5153ExtendProperty, // #45687
      VRedProperty: Chip5153ExtendProperty, // #45689
    }),
  ],
  'Chip5153RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5153RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45682
 */
export const Chip5153RGBVExtendPropey: t.Type<
  Chip5153RGBVExtendPropey,
  Chip5153RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5153RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5153RGBVExtendPropey') }),
  ],
  'Chip5153RGBVExtendPropey',
);
export interface Chip5153RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: Chip5153ExtendProperty;
  GreenProperty?: Chip5153ExtendProperty;
  BlueProperty?: Chip5153ExtendProperty;
  VRedProperty?: Chip5153ExtendProperty;
}
export interface Chip5153RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: Chip5153ExtendPropertyEncoded;
  GreenProperty?: Chip5153ExtendPropertyEncoded;
  BlueProperty?: Chip5153ExtendPropertyEncoded;
  VRedProperty?: Chip5153ExtendPropertyEncoded;
}
export interface Chip5153RGBVExtendPropey extends Chip5153RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5153RGBVExtendPropey';
}
export interface Chip5153RGBVExtendPropeyEncoded extends Chip5153RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5153RGBVExtendPropey';
}
