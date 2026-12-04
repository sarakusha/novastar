import * as t from 'io-ts';
import * as common from '../lib/common';
import { CommonIrCabinetType, CommonIrCabinetTypeEnum } from './CommonIrCabinetType'; // import
import { CorrectType, CorrectTypeEnum } from './CorrectType'; // import
import { DataGroupOutPutMode, DataGroupOutPutModeEnum } from './DataGroupOutPutMode'; // import
import { FlashTopology } from './FlashTopology'; // import
import { IrRegularCabinetProperty } from './IrRegularCabinetProperty'; // import
import { LEDModuleProperty } from './LEDModuleProperty'; // import
import { ModuleCascadeDiretion, ModuleCascadeDiretionEnum } from './ModuleCascadeDiretion'; // import
/**
 * Codec for interface {@link ScanBoardPropertyForMonitor}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:26649
 */
export const ScanBoardPropertyForMonitor = t.intersection(
  [
    t.type({
      Width: common.Int32_32, // #26658
      Height: common.Int32_16, // #26660
      ModuleCols: common.Int32_1, // #26662
      ModuleRows: common.Int32_1, // #26664
      PhysicalDataGroupNum: common.Int32_2, // #26666
      LogicalDataGroupNum: common.Int32_8, // #26668
      IsConnectSmartModule: common.Bool_true, // #26676
      DclkHighRatio: common.UInt8_50,
    }),
    t.partial({
      Exceed256DataIsValid: common.Bool, // #26650
      IsKillMode: common.Bool, // #26652
      IsIrRegular: common.Bool, // #26654
      StandardLedModuleProp: LEDModuleProperty, // #26670
      IsConnectHubMonitor: common.Bool, // #26672
      IsSymmetricalOutputMode: common.Bool, // #26674
      CorrectionMode: CorrectType, // #26678
      TinyAfterglowMoment: common.Int32, // #26680
      CommonIrCabinetMode: CommonIrCabinetType, // #26682
      DataGroupOutPutType: DataGroupOutPutMode, // #26684
      ModCascadeType: ModuleCascadeDiretion, // #26686
      IrCabinetProp: IrRegularCabinetProperty, // #26688
      TwentyDataGroupEnable: common.Bool, // #26690
      GroupSwapEnable: common.Bool, // #26692
      GroupSwapInfo: common.buffer_MAX_SCANNER_DATAGROUP, // #26694
      IsEnableMonitorRGB: common.Bool, // #26696
      MonitorRGBCode: common.buffer_COLOR_COUNT, // #26698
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
}
