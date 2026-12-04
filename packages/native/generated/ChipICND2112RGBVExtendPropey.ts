import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2112ExtendProperty,
  ChipICND2112ExtendPropertyEncoded,
} from './ChipICND2112ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2112RGBVExtendPropeyBase: t.Type<
  ChipICND2112RGBVExtendPropeyBase,
  ChipICND2112RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipICND2112ExtendProperty, // #168
      GreenProperty: ChipICND2112ExtendProperty, // #170
      BlueProperty: ChipICND2112ExtendProperty, // #172
      VRedProperty: ChipICND2112ExtendProperty, // #174
      IsAdvancedMode: common.Bool, // #230
      MaxUnitChipPerScan: common.Int32, // #242
    }),
  ],
  'ChipICND2112RGBVExtendPropeyBase',
);
/**
 * Codec for {@link ChipICND2112RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2112.decompiled.cs:161
 */
export const ChipICND2112RGBVExtendPropey: t.Type<
  ChipICND2112RGBVExtendPropey,
  ChipICND2112RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2112RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2112RGBVExtendPropey') }),
  ],
  'ChipICND2112RGBVExtendPropey',
);
export interface ChipICND2112RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2112ExtendProperty;
  GreenProperty?: ChipICND2112ExtendProperty;
  BlueProperty?: ChipICND2112ExtendProperty;
  VRedProperty?: ChipICND2112ExtendProperty;
  IsAdvancedMode?: boolean;
  MaxUnitChipPerScan?: number;
}
export interface ChipICND2112RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2112ExtendPropertyEncoded;
  GreenProperty?: ChipICND2112ExtendPropertyEncoded;
  BlueProperty?: ChipICND2112ExtendPropertyEncoded;
  VRedProperty?: ChipICND2112ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  MaxUnitChipPerScan?: number;
}
export interface ChipICND2112RGBVExtendPropey extends ChipICND2112RGBVExtendPropeyBase {
  '@_xsi:type'?: 'ChipICND2112RGBVExtendPropey';
}
export interface ChipICND2112RGBVExtendPropeyEncoded extends ChipICND2112RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2112RGBVExtendPropey';
}
