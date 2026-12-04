import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link FlashTopologyAndMeaasge}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70118
 */
export const FlashTopologyAndMeaasge = t.intersection(
  [
    t.type({
      ThisFlashExist: common.Bool_true,
    }),
    t.partial({
      SerialNumOfThisBus: common.Int32, // #70143
      FlashSerialNumOnThisBus: common.Int32, // #70167
      StartXOfThisFlash: common.Int32, // #70179
      StartYOfThisFlash: common.Int32, // #70191
      TotalFlashCascadedOnThisBus: common.Int32, // #70203
      PixelColsOfThisFlash: common.Int32, // #70215
      PixelRowsOfThisFlash: common.Int32, // #70227
      GroupNumInModule: common.Int32, // #70239
      GroupOrderInModule: common.Base64,
    }),
  ],
  'FlashTopologyAndMeaasge',
);
export interface FlashTopologyAndMeaasge extends t.TypeOf<typeof FlashTopologyAndMeaasge> {}
