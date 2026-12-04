import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetType, CabinetTypeEnum } from './CabinetType'; // import
import { ModuleInIrRegularCabinet } from './ModuleInIrRegularCabinet'; // import
/**
 * Codec for interface {@link IrRegularCabinetProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:28986
 */
export const IrRegularCabinetProperty = t.intersection(
  [
    t.type({
      Name: common.string_empty, // #29112
      CabinetVersion: common.string_20, // #29152
      ModuleListInCabinet: common.XMLArray(ModuleInIrRegularCabinet, 'ModuleInIrRegularCabinet'),
    }),
    t.partial({
      PhysicalDataGroupNum: common.Int32, // #29124
      CabinetType, // #29136
      Width: common.Int32, // #29138
      Height: common.Int32, // #29140
      MaxSumOfScanPointInGroup: common.Int32, // #29142
      PointTableData: common.Base64, // #29154
      PumpModel: common.Int32, // #29156
      pumpGroupsLines: common.Base64, // #29168
      PumpWidthReduction: common.Int32, // #29180
      PumpHeightReduction: common.Int32, // #29192
      RelativeXPoint: common.Int32, // #29204
      RelativeYPoint: common.Int32, // #29206
      CoordinateOfGroupsJsonStr: t.string,
    }),
  ],
  'IrRegularCabinetProperty',
);
export interface IrRegularCabinetProperty extends t.TypeOf<typeof IrRegularCabinetProperty> {
  CabinetType?: CabinetTypeEnum;
}
