import * as t from 'io-ts';
import * as common from '../lib/common';
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { ModuleGroupInCabinet } from './ModuleGroupInCabinet'; // import
/**
 * Codec for interface {@link ModuleInIrRegularCabinet}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:29026
 */
export const ModuleInIrRegularCabinet = t.intersection(
  [
    t.type({
      GroupInfoInCabinet: common.XMLArray(ModuleGroupInCabinet, 'ModuleGroupInCabinet'),
    }),
    t.partial({
      Id: t.string, // #29027
      ModuleProperty: LEDModuleProperty, // #29029
      HubIndex: common.Int32, // #29031
      XInCabinet: common.Int32, // #29033
      YInCabinet: common.Int32, // #29035
      PixelColInCabinet: common.Int32, // #29037
      PixelRowInCabinet: common.Int32, // #29041
      IsSector: common.Bool, // #29043
      SectorPoint: common.PointFromString,
    }),
  ],
  'ModuleInIrRegularCabinet',
);
export interface ModuleInIrRegularCabinet extends t.TypeOf<typeof ModuleInIrRegularCabinet> {
  ModuleProperty?: LEDModuleProperty;
}
