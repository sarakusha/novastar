import * as t from 'io-ts';
import * as common from '../lib/common';
import { ScanType, ScanTypeEnum } from './ScanType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip16169sExtendPropertyBase: t.Type<
  Chip16169sExtendPropertyBase,
  Chip16169sExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      FailureLEDEliminationGainLevel: common.UInt8_32,
    }),
    t.partial({
      GrayHorizontalStripesEliminateLow: common.Bool, // #66404
      LowGayCompensation: common.UInt8, // #66406
      FailureLEDElimination: common.Bool, // #66408
      OpenTestGrade: common.UInt8, // #66410
      ShadowVoltage: common.UInt8, // #66412
      IsClearGhostEnable: common.Bool, // #66414
      SubFields: common.UInt8, // #66416
      ScanType, // #66418
      GrayDepth: common.UInt8, // #66420
      LowGayCompensationEnhance: common.Bool, // #66422
      Gain: common.UInt8,
    }),
  ],
  'Chip16169sExtendPropertyBase',
);
/**
 * Codec for {@link Chip16169sExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:66402
 */
export const Chip16169sExtendProperty: t.Type<
  Chip16169sExtendProperty,
  Chip16169sExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    Chip16169sExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('Chip16169sExtendProperty') }),
  ],
  'Chip16169sExtendProperty',
);
export interface Chip16169sExtendPropertyBase extends ChipBaseExtendPropey {
  GrayHorizontalStripesEliminateLow?: boolean;
  LowGayCompensation?: number;
  FailureLEDElimination?: boolean;
  OpenTestGrade?: number;
  ShadowVoltage?: number;
  IsClearGhostEnable?: boolean;
  SubFields?: number;
  ScanType?: ScanTypeEnum;
  GrayDepth?: number;
  LowGayCompensationEnhance?: boolean;
  Gain?: number;
  FailureLEDEliminationGainLevel: number;
}
export interface Chip16169sExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  GrayHorizontalStripesEliminateLow?: boolean;
  LowGayCompensation?: number;
  FailureLEDElimination?: boolean;
  OpenTestGrade?: number;
  ShadowVoltage?: number;
  IsClearGhostEnable?: boolean;
  SubFields?: number;
  ScanType?: keyof typeof ScanTypeEnum;
  GrayDepth?: number;
  LowGayCompensationEnhance?: boolean;
  Gain?: number;
  FailureLEDEliminationGainLevel: number;
}
export interface Chip16169sExtendProperty extends Chip16169sExtendPropertyBase {
  '@_xsi:type'?: 'Chip16169sExtendProperty';
}
export interface Chip16169sExtendPropertyEncoded extends Chip16169sExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'Chip16169sExtendProperty';
}
