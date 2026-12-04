import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum GammaModelEnum {
  Normal = 0,
  LSGamma = 1,
  Unknown = 255,
}
/**
 * Codec for {@link GammaModelEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:1695
 */
export const GammaModel = EnumFromString(GammaModelEnum, 'GammaModel');
