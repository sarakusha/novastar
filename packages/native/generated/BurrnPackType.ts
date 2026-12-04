import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum BurrnPackTypeEnum {
  MCU,
  FPGA,
  FontLib,
  GammaTable,
  FunctionTable,
  OTHER,
  SoftwareTable,
}
/**
 * Codec for {@link BurrnPackTypeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2395
 */
export const BurrnPackType = EnumFromString(BurrnPackTypeEnum, 'BurrnPackType');
