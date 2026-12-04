import * as t from 'io-ts';
import * as common from '../lib/common';
import { SubpixelLightPointLayout, SubpixelLightPointLayoutEnum } from './SubpixelLightPointLayout'; // import
import { SubpixelLightPointMode, SubpixelLightPointModeEnum } from './SubpixelLightPointMode'; // import
/**
 * Codec for interface {@link VirtualModeParams}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:74125
 */
export const VirtualModeParams = t.intersection(
  [
    t.type({
      SubpixelModeNew: common.Int32_1, // #74188
      SubpixelLightPointLayout: common.withDefault(SubpixelLightPointLayout, 'RBG'),
    }),
    t.partial({
      IsVirtualScreen: common.Bool, // #74138
      VirtualMapNew: common.Int32, // #74163
      RGBModeNew: common.Int32, // #74175
      SubpixelLightPointMode,
    }),
  ],
  'VirtualModeParams',
);
export interface VirtualModeParams extends t.TypeOf<typeof VirtualModeParams> {
  SubpixelLightPointMode?: SubpixelLightPointModeEnum;
  SubpixelLightPointLayout: SubpixelLightPointLayoutEnum;
}
