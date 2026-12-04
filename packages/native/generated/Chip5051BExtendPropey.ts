import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5051BExtendPropeyBase: t.Type<
  Chip5051BExtendPropeyBase,
  Chip5051BExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      EliminateAfterLow: common.UInt8, // #45615
      FirstSweepElimination: common.UInt8, // #45628
      GrayscaleUniformitySettingEn: common.Bool, // #45641
    }),
  ],
  'Chip5051BExtendPropeyBase',
);
/**
 * Codec for {@link Chip5051BExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45608
 */
export const Chip5051BExtendPropey: t.Type<
  Chip5051BExtendPropey,
  Chip5051BExtendPropeyEncoded,
  unknown
> = t.intersection(
  [Chip5051BExtendPropeyBase, t.partial({ '@_xsi:type': t.literal('Chip5051BExtendPropey') })],
  'Chip5051BExtendPropey',
);
export interface Chip5051BExtendPropeyBase extends ChipBaseExtendPropey {
  EliminateAfterLow?: number;
  FirstSweepElimination?: number;
  GrayscaleUniformitySettingEn?: boolean;
}
export interface Chip5051BExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  EliminateAfterLow?: number;
  FirstSweepElimination?: number;
  GrayscaleUniformitySettingEn?: boolean;
}
export interface Chip5051BExtendPropey extends Chip5051BExtendPropeyBase {
  '@_xsi:type'?: 'Chip5051BExtendPropey';
}
export interface Chip5051BExtendPropeyEncoded extends Chip5051BExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5051BExtendPropey';
}
