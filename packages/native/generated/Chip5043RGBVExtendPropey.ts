import * as t from 'io-ts';
import {
  ChipMBI5043ExtendProperty,
  ChipMBI5043ExtendPropertyEncoded,
} from './ChipMBI5043ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5043RGBVExtendPropeyBase: t.Type<
  Chip5043RGBVExtendPropeyBase,
  Chip5043RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipMBI5043ExtendProperty, // #59412
      GreenProperty: ChipMBI5043ExtendProperty, // #59414
      BlueProperty: ChipMBI5043ExtendProperty, // #59416
      VRedProperty: ChipMBI5043ExtendProperty, // #59418
    }),
  ],
  'Chip5043RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5043RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:59411
 */
export const Chip5043RGBVExtendPropey: t.Type<
  Chip5043RGBVExtendPropey,
  Chip5043RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5043RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5043RGBVExtendPropey') }),
  ],
  'Chip5043RGBVExtendPropey',
);
export interface Chip5043RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI5043ExtendProperty;
  GreenProperty?: ChipMBI5043ExtendProperty;
  BlueProperty?: ChipMBI5043ExtendProperty;
  VRedProperty?: ChipMBI5043ExtendProperty;
}
export interface Chip5043RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI5043ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5043ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5043ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5043ExtendPropertyEncoded;
}
export interface Chip5043RGBVExtendPropey extends Chip5043RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5043RGBVExtendPropey';
}
export interface Chip5043RGBVExtendPropeyEncoded extends Chip5043RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5043RGBVExtendPropey';
}
