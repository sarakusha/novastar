import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetType, CabinetTypeEnum } from './CabinetType'; // import
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { ModuleCascadeDiretion, ModuleCascadeDiretionEnum } from './ModuleCascadeDiretion'; // import
/**
 * Codec for interface {@link RegularCabinetProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:38441
 */
export const RegularCabinetProperty = t.intersection(
  [
    t.type({
      Name: common.string_empty, // #38458
      CabinetVersion: common.string_20,
    }),
    t.partial({
      ModCascadeType: ModuleCascadeDiretion, // #38470
      CabinetType, // #38482
      Width: common.Int32, // #38484
      Height: common.Int32, // #38486
      PointTableData: common.Base64, // #38488
      ModColsInCabinet: common.UInt8, // #38490
      ModRowsInCabinet: common.UInt8, // #38492
      ModuleProperty: LEDModuleProperty,
    }),
  ],
  'RegularCabinetProperty',
);
export interface RegularCabinetProperty extends t.TypeOf<typeof RegularCabinetProperty> {
  ModCascadeType?: ModuleCascadeDiretionEnum;
  CabinetType?: CabinetTypeEnum;
  ModuleProperty?: LEDModuleProperty;
}
