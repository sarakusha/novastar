import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum FrequencyTypeEnum {
  V20 = 1,
  V10,
  V30,
  V25,
  V21,
}
/**
 * Codec for {@link FrequencyTypeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2333
 */
export const FrequencyType = EnumFromString(FrequencyTypeEnum, 'FrequencyType');
