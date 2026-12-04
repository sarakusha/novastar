import * as t from 'io-ts';
import * as common from '../lib/common';
import { CommonIrCabinetType, CommonIrCabinetTypeEnum } from './CommonIrCabinetType'; // import
import { CorrectType, CorrectTypeEnum } from './CorrectType'; // import
import { DataGroupOutPutMode, DataGroupOutPutModeEnum } from './DataGroupOutPutMode'; // import
import { FlashTopology } from './FlashTopology'; // import
import { IrRegularCabinetProperty } from './IrRegularCabinetProperty'; // import
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { ModuleCascadeDiretion, ModuleCascadeDiretionEnum } from './ModuleCascadeDiretion'; // import
import { RotateAngle, RotateAngleEnum } from './RotateAngle'; // import
/**
 * Codec for interface {@link ScanBoardPropertyForMonitor}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:27952
 */
export const ScanBoardPropertyForMonitor = t.intersection(
  [
    t.type({
      Width: common.Int32_32, // #27961
      Height: common.Int32_16, // #27963
      ModuleCols: common.Int32_1, // #27965
      ModuleRows: common.Int32_1, // #27967
      PhysicalDataGroupNum: common.Int32_2, // #27969
      LogicalDataGroupNum: common.Int32_8, // #27971
      IsConnectSmartModule: common.Bool_true, // #27979
      DclkHighRatio: common.UInt8_50, // #28003
      CabinetRotateAngle: common.withDefault(RotateAngle, 'R_360'),
    }),
    t.partial({
      Exceed256DataIsValid: common.Bool, // #27953
      IsKillMode: common.Bool, // #27955
      IsIrRegular: common.Bool, // #27957
      StandardLedModuleProp: LEDModuleProperty, // #27973
      IsConnectHubMonitor: common.Bool, // #27975
      IsSymmetricalOutputMode: common.Bool, // #27977
      CorrectionMode: CorrectType, // #27981
      TinyAfterglowMoment: common.Int32, // #27983
      CommonIrCabinetMode: CommonIrCabinetType, // #27985
      DataGroupOutPutType: DataGroupOutPutMode, // #27987
      ModCascadeType: ModuleCascadeDiretion, // #27989
      IrCabinetProp: IrRegularCabinetProperty, // #27991
      TwentyDataGroupEnable: common.Bool, // #27993
      GroupSwapEnable: common.Bool, // #27995
      GroupSwapInfo: common.buffer_MAX_SCANNER_DATAGROUP, // #27997
      IsEnableMonitorRGB: common.Bool, // #27999
      MonitorRGBCode: common.buffer_COLOR_COUNT, // #28001
      FlashPTopology: FlashTopology,
    }),
  ],
  'ScanBoardPropertyForMonitor',
);
export interface ScanBoardPropertyForMonitor extends t.TypeOf<typeof ScanBoardPropertyForMonitor> {
  StandardLedModuleProp?: LEDModuleProperty;
  CorrectionMode?: CorrectTypeEnum;
  CommonIrCabinetMode?: CommonIrCabinetTypeEnum;
  DataGroupOutPutType?: DataGroupOutPutModeEnum;
  ModCascadeType?: ModuleCascadeDiretionEnum;
  IrCabinetProp?: IrRegularCabinetProperty;
  FlashPTopology?: FlashTopology;
  CabinetRotateAngle: RotateAngleEnum;
}
