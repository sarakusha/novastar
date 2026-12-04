import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum HDReModeStateEnum {
  SDR = 0,
  HDR10 = 88, // 0x58
  HLG = 120,
}
/**
 * Codec for {@link HDReModeStateEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2291
 */
export const HDReModeState = EnumFromString(HDReModeStateEnum, 'HDReModeState');
