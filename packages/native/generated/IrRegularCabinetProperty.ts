import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetType, CabinetTypeEnum } from './CabinetType'; // import
import { ModuleInIrRegularCabinet } from './ModuleInIrRegularCabinet'; // import
/**
 * Codec for interface {@link IrRegularCabinetProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:27549
 */
export const IrRegularCabinetProperty = t.intersection(
  [
    t.type({
      Name: common.string_empty, // #27671
      CabinetVersion: common.string_20, // #27711
      ModuleListInCabinet: common.XMLArray(ModuleInIrRegularCabinet, 'ModuleInIrRegularCabinet'),
    }),
    t.partial({
      PhysicalDataGroupNum: common.Int32, // #27683
      CabinetType, // #27695
      Width: common.Int32, // #27697
      Height: common.Int32, // #27699
      MaxSumOfScanPointInGroup: common.Int32, // #27701
      PointTableData: common.Base64, // #27713
      PumpModel: common.Int32, // #27715
      pumpGroupsLines: common.Base64, // #27727
      PumpWidthReduction: common.Int32, // #27739
      PumpHeightReduction: common.Int32, // #27751
      RelativeXPoint: common.Int32, // #27763
      RelativeYPoint: common.Int32, // #27765
      CoordinateOfGroupsJsonStr: t.string,
    }),
  ],
  'IrRegularCabinetProperty',
);
export interface IrRegularCabinetProperty extends t.TypeOf<typeof IrRegularCabinetProperty> {
  CabinetType?: CabinetTypeEnum;
}
