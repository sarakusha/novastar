import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum HDEnableModeEnum {
  Bit12 = 120, // 0x78
  Bit10 = 90, // 0x5A
  Bit8 = 5,
  Bit10Nomorl = 165, // 0xA5
  HDR = 170, // 0xAA
  HLG = 85,
}
/**
 * Codec for {@link HDEnableModeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2282
 */
export const HDEnableMode = EnumFromString(HDEnableModeEnum, 'HDEnableMode');
