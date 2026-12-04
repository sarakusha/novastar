import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link FlashTopologyAndMeaasge}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67727
 */
export const FlashTopologyAndMeaasge = t.intersection(
  [
    t.type({
      ThisFlashExist: common.Bool_true,
    }),
    t.partial({
      SerialNumOfThisBus: common.Int32, // #67752
      FlashSerialNumOnThisBus: common.Int32, // #67776
      StartXOfThisFlash: common.Int32, // #67788
      StartYOfThisFlash: common.Int32, // #67800
      TotalFlashCascadedOnThisBus: common.Int32, // #67812
      PixelColsOfThisFlash: common.Int32, // #67824
      PixelRowsOfThisFlash: common.Int32, // #67836
      GroupNumInModule: common.Int32, // #67848
      GroupOrderInModule: common.Base64,
    }),
  ],
  'FlashTopologyAndMeaasge',
);
export interface FlashTopologyAndMeaasge extends t.TypeOf<typeof FlashTopologyAndMeaasge> {}
