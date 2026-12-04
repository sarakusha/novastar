import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipFM6182ExtendProperty,
  ChipFM6182ExtendPropertyEncoded,
} from './ChipFM6182ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipFM6182RGBVExtendPropeyBase: t.Type<
  ChipFM6182RGBVExtendPropeyBase,
  ChipFM6182RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipFM6182ExtendProperty, // #60084
      GreenProperty: ChipFM6182ExtendProperty, // #60086
      BlueProperty: ChipFM6182ExtendProperty, // #60088
      VRedProperty: ChipFM6182ExtendProperty, // #60090
      IsAdvancedMode: common.Bool, // #60094
    }),
  ],
  'ChipFM6182RGBVExtendPropeyBase',
);
/**
 * Codec for {@link ChipFM6182RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60083
 */
export const ChipFM6182RGBVExtendPropey: t.Type<
  ChipFM6182RGBVExtendPropey,
  ChipFM6182RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    ChipFM6182RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('ChipFM6182RGBVExtendPropey') }),
  ],
  'ChipFM6182RGBVExtendPropey',
);
export interface ChipFM6182RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipFM6182ExtendProperty;
  GreenProperty?: ChipFM6182ExtendProperty;
  BlueProperty?: ChipFM6182ExtendProperty;
  VRedProperty?: ChipFM6182ExtendProperty;
  IsAdvancedMode?: boolean;
}
export interface ChipFM6182RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipFM6182ExtendPropertyEncoded;
  GreenProperty?: ChipFM6182ExtendPropertyEncoded;
  BlueProperty?: ChipFM6182ExtendPropertyEncoded;
  VRedProperty?: ChipFM6182ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
}
export interface ChipFM6182RGBVExtendPropey extends ChipFM6182RGBVExtendPropeyBase {
  '@_xsi:type'?: 'ChipFM6182RGBVExtendPropey';
}
export interface ChipFM6182RGBVExtendPropeyEncoded extends ChipFM6182RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'ChipFM6182RGBVExtendPropey';
}
