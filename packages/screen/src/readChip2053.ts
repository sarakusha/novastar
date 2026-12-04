import type { Chip2053ExtendPropety } from '@novastar/native/Chip2053ExtendPropety';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';

type ChipProperties = Pick<ScanBoardProperty, 'RedGain' | 'GreenGain' | 'BlueGain' | 'VRedGain'> & {
  ChipPropey: Chip2053ExtendPropety & { '@_xsi:type': 'Chip2053ExtendPropety' };
};

const gain = (word: number): number =>
  Math.max(0, ((word & 0x1ff) >>> 1) - 64 + (word & 0x200 ? 192 : 0));

const headDarkLine = (word: number): number => Math.max(0, ((word >>> 4) & 7) - 3);
function firstLineSlant(word: number): number {
  const setting = (word >>> 4) & 7;
  return setting === 0 ? 0 : (setting - 3) & 0xff;
}

/**
 * Decode the five ICN2053/ICN2050 register groups copied into the 512-byte parameter table.
 * @see Nova.LCT.GigabitSystem.DataClass.dll, ScanBoardProperty.FromArray and
 * ChipICN2053RegistorConfig.FromBytes, FromBytesSecondReg, FromBytesThirdReg,
 * FromBytesSpecialReg and FromBytesFiveReg.
 */
export function readChip2053(table: Buffer): ChipProperties {
  const first = [141, 143, 145, 147].map((offset) => table.readUInt16LE(offset));
  const second = [234, 236, 238, 240].map((offset) => table.readUInt16LE(offset));
  const third = [113, 115, 117, 119].map((offset) => table.readUInt16LE(offset));
  const special = [245, 247, 249].map((offset) => table.readUInt16LE(offset));
  const fifth = [344, 346, 348].map((offset) => table.readUInt16LE(offset));
  // The vendor extracts this setting from the red register for all three channels.
  const lowAsh = (first[0] >>> 6) & 3;
  return {
    RedGain: gain(second[0]),
    GreenGain: gain(second[1]),
    BlueGain: gain(second[2]),
    VRedGain: gain(second[3]),
    ChipPropey: {
      '@_xsi:type': 'Chip2053ExtendPropety',
      IsAdvancedMode: (second[3] & 1) !== 0,
      EnhancedModeSwitch: (first[3] & 2) !== 0,
      EnhancedMode: (first[3] >>> 2) & 3,
      FailureLEDElimination: (first[0] & 0x4000) !== 0,
      RAberrationOptimize: (first[0] & 8) !== 0,
      GAberrationOptimize: (first[1] & 8) !== 0,
      BAberrationOptimize: (first[2] & 8) !== 0,
      RLowAshPitsImprove: lowAsh,
      GLowAshPitsImprove: lowAsh,
      BLowAshPitsImprove: lowAsh,
      RVanishingStrength: (second[0] >>> 10) & 31,
      GVanishingStrength: (second[1] >>> 10) & 31,
      BVanishingStrength: (second[2] >>> 10) & 31,
      RBlackingEnhance: (second[0] & 1) === 0,
      GBlackingEnhance: (second[1] & 1) === 0,
      BBlackingEnhance: (second[2] & 1) === 0,
      RdeGhost: (third[0] & 4) !== 0,
      GdeGhost: (third[1] & 4) !== 0,
      BdeGhost: (third[2] & 4) !== 0,
      RColorAdjust: (third[0] >>> 4) & 15,
      GColorAdjust: (third[1] >>> 4) & 15,
      BColorAdjust: (third[2] >>> 4) & 15,
      RColorAdjustEn: (special[0] & 0x4000) !== 0,
      GColorAdjustEn: (special[1] & 0x4000) !== 0,
      BColorAdjustEn: (special[2] & 0x4000) !== 0,
      RHeadDarkLineOpt: headDarkLine(special[0]),
      GHeadDarkLineOpt: headDarkLine(special[1]),
      BHeadDarkLineOpt: headDarkLine(special[2]),
      RFirstLineSlantsDarkOptimization: firstLineSlant(special[0]),
      GFirstLineSlantsDarkOptimization: firstLineSlant(special[1]),
      BFirstLineSlantsDarkOptimization: firstLineSlant(special[2]),
      RRemoveBadPointGain: fifth[0] & 0x1ff,
      GRemoveBadPointGain: fifth[1] & 0x1ff,
      BRemoveBadPointGain: fifth[2] & 0x1ff,
      IsCustomMode: (fifth[2] & 0x8000) !== 0,
      RedRegValueConfigFirst: first[0],
      GreenRegValueConfigFirst: first[1],
      BlueRegValueConfigFirst: first[2],
      VRedRegValueConfigFirst: first[3],
      RedRegValueConfigSecond: second[0],
      GreenRegValueConfigSecond: second[1],
      BlueRegValueConfigSecond: second[2],
      VRedRegValueConfigSecond: second[3],
      RedRegValueConfigThird: third[0],
      GreenRegValueConfigThird: third[1],
      BlueRegValueConfigThird: third[2],
      VRedRegValueConfigThird: third[3],
      RedRegValueConfigSpecial: special[0],
      GreenRegValueConfigSpecial: special[1],
      BlueRegValueConfigSpecial: special[2],
      RedRegValueConfigFifth: fifth[0],
      GreenRegValueConfigFifth: fifth[1],
      BlueRegValueConfigFifth: fifth[2],
    },
  };
}
