import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum SourceModeEnum {
  None = 0,
  SDR = 1,
  HDR = 2,
  HLG = 3,
  Unknow = 255,
}
/**
 * Codec for {@link SourceModeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2303
 */
export const SourceMode = EnumFromString(SourceModeEnum, 'SourceMode');
