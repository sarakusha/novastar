import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum PQModeEnum {
  ST2084 = 88, // 0x58
  ST2086 = 120, // 0x78
  Unknow = 255,
}
/**
 * Codec for {@link PQModeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2297
 */
export const PQMode = EnumFromString(PQModeEnum, 'PQMode');
