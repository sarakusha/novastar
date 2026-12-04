import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const Chip9373ExtendPropetyBase: t.Type<
  Chip9373ExtendPropetyBase,
  Chip9373ExtendPropetyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      BFirstScancompensation: common.UInt8_2, // #43477
      BlueVanishingRating: common.UInt8_1, // #43490
      CrossEn: common.Bool_true, // #43555
      GCurrentCompensationThird: common.UInt8_1, // #43568
      GFirstScancompensation: common.UInt8_1, // #43594
      GrayDepth: common.UInt8_2, // #43607
      GreenVanishingRating: common.UInt8_2, // #43698
      RCurrentCompensationThird: common.UInt8_2, // #43711
      RedVanishingRating: common.UInt8_3, // #43776
      VRCurrentCompensationThird: common.UInt8_2, // #43789
      VRedVanishingRating: common.UInt8_3,
    }),
    t.partial({
      BCompensationMode: common.UInt8, // #43412
      BCurrentCompensationFirst: common.UInt8, // #43425
      BCurrentCompensationSec: common.UInt8, // #43438
      BCurrentCompensationThird: common.UInt8, // #43464
      BLowGrayValue: common.UInt8, // #43503
      GclkMutiRate: common.Bool, // #43516
      GCompensationMode: common.UInt8, // #43529
      GCurrentCompensationFirst: common.UInt8, // #43542
      GCurrentCompensationSec: common.UInt8, // #43581
      GLowGrayValue: common.UInt8, // #43620
      RCompensationMode: common.UInt8, // #43633
      RCurrentCompensationFirst: common.UInt8, // #43646
      RCurrentCompensationSec: common.UInt8, // #43659
      RCurrentCompensationFo: common.UInt8, // #43672
      GCurrentCompensationFo: common.UInt8, // #43685
      BCurrentCompensationFo: common.UInt8, // #43724
      RFirstScancompensation: common.UInt8, // #43737
      RLowGrayValue: common.UInt8, // #43750
      VRCurrentCompensationFirst: common.UInt8, // #43763
      VRCurrentCompensationSec: common.UInt8, // #43802
      VRFirstScancompensation: common.UInt8, // #43815
      VRLowGrayValue: common.UInt8,
    }),
  ],
  'Chip9373ExtendPropetyBase',
);
/**
 * Codec for {@link Chip9373ExtendPropety}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:43344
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
export type Chip9373ExtendPropetyBaseEncoded = Chip9373ExtendPropetyBase;
export interface Chip9373ExtendPropety extends Chip9373ExtendPropetyBase {
  '@_xsi:type'?: 'Chip9373ExtendPropety';
}
export type Chip9373ExtendPropetyEncoded = Chip9373ExtendPropety;
