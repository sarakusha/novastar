import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip9373ExtendPropetyBase: t.Type<
  Chip9373ExtendPropetyBase,
  Chip9373ExtendPropetyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      BFirstScancompensation: common.UInt8_2, // #45868
      BlueVanishingRating: common.UInt8_1, // #45881
      CrossEn: common.Bool_true, // #45946
      GCurrentCompensationThird: common.UInt8_1, // #45959
      GFirstScancompensation: common.UInt8_1, // #45985
      GrayDepth: common.UInt8_2, // #45998
      GreenVanishingRating: common.UInt8_2, // #46089
      RCurrentCompensationThird: common.UInt8_2, // #46102
      RedVanishingRating: common.UInt8_3, // #46167
      VRCurrentCompensationThird: common.UInt8_2, // #46180
      VRedVanishingRating: common.UInt8_3,
    }),
    t.partial({
      BCompensationMode: common.UInt8, // #45803
      BCurrentCompensationFirst: common.UInt8, // #45816
      BCurrentCompensationSec: common.UInt8, // #45829
      BCurrentCompensationThird: common.UInt8, // #45855
      BLowGrayValue: common.UInt8, // #45894
      GclkMutiRate: common.Bool, // #45907
      GCompensationMode: common.UInt8, // #45920
      GCurrentCompensationFirst: common.UInt8, // #45933
      GCurrentCompensationSec: common.UInt8, // #45972
      GLowGrayValue: common.UInt8, // #46011
      RCompensationMode: common.UInt8, // #46024
      RCurrentCompensationFirst: common.UInt8, // #46037
      RCurrentCompensationSec: common.UInt8, // #46050
      RCurrentCompensationFo: common.UInt8, // #46063
      GCurrentCompensationFo: common.UInt8, // #46076
      BCurrentCompensationFo: common.UInt8, // #46115
      RFirstScancompensation: common.UInt8, // #46128
      RLowGrayValue: common.UInt8, // #46141
      VRCurrentCompensationFirst: common.UInt8, // #46154
      VRCurrentCompensationSec: common.UInt8, // #46193
      VRFirstScancompensation: common.UInt8, // #46206
      VRLowGrayValue: common.UInt8,
    }),
  ],
  'Chip9373ExtendPropetyBase',
);
/**
 * Codec for {@link Chip9373ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:45736
 */
export const Chip9373ExtendPropety: t.Type<
  Chip9373ExtendPropety,
  Chip9373ExtendPropetyEncoded,
  unknown
> = t.intersection(
  [Chip9373ExtendPropetyBase, t.partial({ '@_xsi:type': t.literal('Chip9373ExtendPropety') })],
  'Chip9373ExtendPropety',
);
export interface Chip9373ExtendPropetyBase extends ChipBaseExtendPropey {
  BCompensationMode?: number;
  BCurrentCompensationFirst?: number;
  BCurrentCompensationSec?: number;
  BCurrentCompensationThird?: number;
  BFirstScancompensation: number;
  BLowGrayValue?: number;
  BlueVanishingRating: number;
  CrossEn: boolean;
  GclkMutiRate?: boolean;
  GCompensationMode?: number;
  GCurrentCompensationFirst?: number;
  GCurrentCompensationSec?: number;
  GCurrentCompensationThird: number;
  GFirstScancompensation: number;
  GLowGrayValue?: number;
  GrayDepth: number;
  GreenVanishingRating: number;
  RCompensationMode?: number;
  RCurrentCompensationFirst?: number;
  RCurrentCompensationSec?: number;
  RCurrentCompensationFo?: number;
  GCurrentCompensationFo?: number;
  BCurrentCompensationFo?: number;
  RCurrentCompensationThird: number;
  RedVanishingRating: number;
  RFirstScancompensation?: number;
  RLowGrayValue?: number;
  VRCurrentCompensationFirst?: number;
  VRCurrentCompensationSec?: number;
  VRCurrentCompensationThird: number;
  VRedVanishingRating: number;
  VRFirstScancompensation?: number;
  VRLowGrayValue?: number;
}
export interface Chip9373ExtendPropetyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  BCompensationMode?: number;
  BCurrentCompensationFirst?: number;
  BCurrentCompensationSec?: number;
  BCurrentCompensationThird?: number;
  BFirstScancompensation: number;
  BLowGrayValue?: number;
  BlueVanishingRating: number;
  CrossEn: boolean;
  GclkMutiRate?: boolean;
  GCompensationMode?: number;
  GCurrentCompensationFirst?: number;
  GCurrentCompensationSec?: number;
  GCurrentCompensationThird: number;
  GFirstScancompensation: number;
  GLowGrayValue?: number;
  GrayDepth: number;
  GreenVanishingRating: number;
  RCompensationMode?: number;
  RCurrentCompensationFirst?: number;
  RCurrentCompensationSec?: number;
  RCurrentCompensationFo?: number;
  GCurrentCompensationFo?: number;
  BCurrentCompensationFo?: number;
  RCurrentCompensationThird: number;
  RedVanishingRating: number;
  RFirstScancompensation?: number;
  RLowGrayValue?: number;
  VRCurrentCompensationFirst?: number;
  VRCurrentCompensationSec?: number;
  VRCurrentCompensationThird: number;
  VRedVanishingRating: number;
  VRFirstScancompensation?: number;
  VRLowGrayValue?: number;
}
export interface Chip9373ExtendPropety extends Chip9373ExtendPropetyBase {
  '@_xsi:type'?: 'Chip9373ExtendPropety';
}
export interface Chip9373ExtendPropetyEncoded extends Chip9373ExtendPropetyBaseEncoded {
  '@_xsi:type'?: 'Chip9373ExtendPropety';
}
