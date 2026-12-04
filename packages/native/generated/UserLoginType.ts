import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum UserLoginTypeEnum {
  UnLogin,
  Admin,
  Debuger,
  Windicator,
  AsyncLogin,
  PingDrLogin,
}
/**
 * Codec for {@link UserLoginTypeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:74455
 */
export const UserLoginType = EnumFromString(UserLoginTypeEnum, 'UserLoginType');
