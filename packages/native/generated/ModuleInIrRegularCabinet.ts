import * as t from 'io-ts';
import * as common from '../lib/common';
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { ModuleGroupInCabinet } from './ModuleGroupInCabinet'; // import
/**
 * Codec for interface {@link ModuleInIrRegularCabinet}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:27589
 */
export const ModuleInIrRegularCabinet = t.intersection(
  [
    t.type({
      GroupInfoInCabinet: common.XMLArray(ModuleGroupInCabinet, 'ModuleGroupInCabinet'),
    }),
    t.partial({
      Id: t.string, // #27590
      ModuleProperty: LEDModuleProperty, // #27592
      HubIndex: common.Int32, // #27594
      XInCabinet: common.Int32, // #27596
      YInCabinet: common.Int32, // #27598
      PixelColInCabinet: common.Int32, // #27600
      PixelRowInCabinet: common.Int32, // #27604
      IsSector: common.Bool, // #27606
      SectorPoint: common.PointFromString,
    }),
  ],
  'ModuleInIrRegularCabinet',
);
export interface ModuleInIrRegularCabinet extends t.TypeOf<typeof ModuleInIrRegularCabinet> {
  ModuleProperty?: LEDModuleProperty;
}
