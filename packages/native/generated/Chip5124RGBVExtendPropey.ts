import * as t from 'io-ts';
import {
  ChipMBI524ExtendProperty,
  ChipMBI524ExtendPropertyEncoded,
} from './ChipMBI524ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5124RGBVExtendPropeyBase: t.Type<
  Chip5124RGBVExtendPropeyBase,
  Chip5124RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI524ExtendProperty, // #60280
      GreenProperty: ChipMBI524ExtendProperty, // #60282
      BlueProperty: ChipMBI524ExtendProperty, // #60284
      VRedProperty: ChipMBI524ExtendProperty, // #60286
    }),
  ],
  'Chip5124RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5124RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60279
 */
export const Chip5124RGBVExtendPropey: t.Type<
  Chip5124RGBVExtendPropey,
  Chip5124RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5124RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5124RGBVExtendPropey') }),
  ],
  'Chip5124RGBVExtendPropey',
);
export interface Chip5124RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI524ExtendProperty;
  GreenProperty?: ChipMBI524ExtendProperty;
  BlueProperty?: ChipMBI524ExtendProperty;
  VRedProperty?: ChipMBI524ExtendProperty;
}
export interface Chip5124RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI524ExtendPropertyEncoded;
  GreenProperty?: ChipMBI524ExtendPropertyEncoded;
  BlueProperty?: ChipMBI524ExtendPropertyEncoded;
  VRedProperty?: ChipMBI524ExtendPropertyEncoded;
}
export interface Chip5124RGBVExtendPropey extends Chip5124RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5124RGBVExtendPropey';
}
export interface Chip5124RGBVExtendPropeyEncoded extends Chip5124RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5124RGBVExtendPropey';
}
