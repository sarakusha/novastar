import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum EMCFunctionV2Enum {
  EMCClose = 0,
  EMCWeak = 80, // 0x50
  EMCMedium = 81, // 0x51
  EMCStrong = 82,
}
/**
 * Codec for {@link EMCFunctionV2Enum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:1729
 */
export const EMCFunctionV2 = EnumFromString(EMCFunctionV2Enum, 'EMCFunctionV2');
