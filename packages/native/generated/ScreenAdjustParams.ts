import * as t from 'io-ts';
import * as common from '../lib/common';
import { ZoomType, ZoomTypeEnum } from './ZoomType'; // import
/**
 * Codec for interface {@link ScreenAdjustParams}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:74084
 */
export const ScreenAdjustParams = t.intersection(
  [
    t.type({
      ScreenXScale: common.Int32_1, // #74089
      ScreenYScale: common.Int32_1, // #74091
      VirtualMap: common.withDefault(common.Int32, 228), // #74093
      ScreenName: common.string_empty,
    }),
    t.partial({
      ScreenXZoomType: ZoomType, // #74085
      ScreenYZoomType: ZoomType, // #74095
      ThreeD: common.UInt8,
    }),
  ],
  'ScreenAdjustParams',
);
export interface ScreenAdjustParams extends t.TypeOf<typeof ScreenAdjustParams> {
  ScreenXZoomType?: ZoomTypeEnum;
  ScreenYZoomType?: ZoomTypeEnum;
}
