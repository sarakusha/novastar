import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link ChipSUM2032ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63203
 */
export const ChipSUM2032ExtendProperty = t.intersection(
  [
    t.type({
      RColumnGhostCancelingMode: common.UInt8_56, // #63237
      GColumnGhostCancelingMode: common.UInt8_56, // #63250
      BColumnGhostCancelingMode: common.UInt8_56, // #63263
      VRColumnGhostCancelingMode: common.UInt8_56, // #63276
      RColumnGhostCanceling: common.UInt8_7, // #63289
      GColumnGhostCanceling: common.UInt8_5, // #63302
      BColumnGhostCanceling: common.UInt8_3, // #63315
      VRColumnGhostCanceling: common.UInt8_7, // #63328
      RLowGrayMode: common.UInt8_7, // #63341
      GLowGrayMode: common.UInt8_1, // #63354
      BLowGrayMode: common.UInt8_1, // #63367
      VRLowGrayMode: common.UInt8_7, // #63380
      RLowGrayCompensation: common.UInt8_1, // #63393
      GLowGrayCompensation: common.UInt8_4, // #63406
      BLowGrayCompensation: common.UInt8_4, // #63419
      VRLowGrayCompensation: common.UInt8_1,
    }),
    t.partial({}),
  ],
  'ChipSUM2032ExtendProperty',
);
export interface ChipSUM2032ExtendProperty extends t.TypeOf<typeof ChipSUM2032ExtendProperty> {}
