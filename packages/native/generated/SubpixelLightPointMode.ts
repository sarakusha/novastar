import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum SubpixelLightPointModeEnum {
  unknow,
  Light_Three_Mode1,
  Light_Three_Mode2,
  Light_Six_Mode1,
  Light_Six_Mode2,
  Light_Four_Mode,
  Light_Six_Mode3,
  Light_Six_Mode4,
  Light_Eight_Mode1,
  Light_Eight_Mode2,
  Light_Eight_Mode3,
  Light_Eight_Mode4,
  Light_Three_Mode3,
  Light_Three_Mode4,
}
/**
 * Codec for {@link SubpixelLightPointModeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.CorrectionProtocol.decompiled.cs:1321
 */
export const SubpixelLightPointMode = EnumFromString(
  SubpixelLightPointModeEnum,
  'SubpixelLightPointMode',
);
