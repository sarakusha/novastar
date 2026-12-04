import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum DatabaseDBTypeEnum {
  Screen = 1,
  Cabinet,
  Module,
}
/**
 * Codec for {@link DatabaseDBTypeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ProtocolEnum.decompiled.cs:2459
 */
export const DatabaseDBType = EnumFromString(DatabaseDBTypeEnum, 'DatabaseDBType');
