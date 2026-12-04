import * as t from 'io-ts';
import * as common from '../lib/common';
import { ZoomType, ZoomTypeEnum } from './ZoomType'; // import
/**
 * Codec for interface {@link ScreenAdjustParams}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:71512
 */
export const ScreenAdjustParams = t.intersection(
  [
    t.type({
      ScreenXScale: common.Int32_1, // #71517
      ScreenYScale: common.Int32_1, // #71519
      VirtualMap: common.withDefault(common.Int32, 228), // #71521
      ScreenName: common.string_empty,
    }),
    t.partial({
      ScreenXZoomType: ZoomType, // #71513
      ScreenYZoomType: ZoomType, // #71523
      ThreeD: common.UInt8,
    }),
  ],
  'ScreenAdjustParams',
);
export interface ScreenAdjustParams extends t.TypeOf<typeof ScreenAdjustParams> {
  ScreenXZoomType?: ZoomTypeEnum;
  ScreenYZoomType?: ZoomTypeEnum;
}
