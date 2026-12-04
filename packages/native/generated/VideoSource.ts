import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum VideoSourceEnum {
  Bit8 = 0,
  Bit10 = 1,
  Bit10HDR = 2,
  unkown = 3,
}
/**
 * Codec for {@link VideoSourceEnum}
 * @category Codecs
 * @see Automatically generated from ../src/legacy/Models.cs.txt:2
 */
export const VideoSource = EnumFromString(VideoSourceEnum, 'VideoSource');
