import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum LowModelEnum {
  ModelOne = 0,
  ModelTWO = 1,
  ModelThree = 2,
  Unknown = 255,
}
/**
 * Codec for {@link LowModelEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.CorrectionProtocol.decompiled.cs:2071
 */
export const LowModel = EnumFromString(LowModelEnum, 'LowModel');
