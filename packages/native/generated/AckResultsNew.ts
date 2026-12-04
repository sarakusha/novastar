import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum AckResultsNewEnum {
  ok = 0,
  timeout = 1,
  requestCrcErr = 2,
  replyCrcErr = 3,
  unknownCmd = 4,
  invalid = 255,
}
/**
 * Codec for {@link AckResultsNewEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/TGDataManager.decompiled.cs:583
 */
export const AckResultsNew = EnumFromString(AckResultsNewEnum, 'AckResultsNew');
