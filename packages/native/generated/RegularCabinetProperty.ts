import * as t from 'io-ts';
import * as common from '../lib/common';
import { CabinetType, CabinetTypeEnum } from './CabinetType'; // import
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { ModuleCascadeDiretion, ModuleCascadeDiretionEnum } from './ModuleCascadeDiretion'; // import
/**
 * Codec for interface {@link RegularCabinetProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:40677
 */
export const RegularCabinetProperty = t.intersection(
  [
    t.type({
      Name: common.string_empty, // #40692
      CabinetVersion: common.string_20,
    }),
    t.partial({
      ModCascadeType: ModuleCascadeDiretion, // #40704
      CabinetType, // #40716
      Width: common.Int32, // #40718
      Height: common.Int32, // #40720
      PointTableData: common.Base64, // #40722
      ModColsInCabinet: common.UInt8, // #40724
      ModRowsInCabinet: common.UInt8, // #40726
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
