// Nova.LCT.GigabitSystem.LEDConfigAccessorBase.dll
import { AutoAdjustRefreshRateParameters } from '@novastar/native/AutoAdjustRefreshRateParameters';
import { AutoAdjustRefreshRateTypeEnum } from '@novastar/native/AutoAdjustRefreshRateType';
import { ChipTypeEnum } from '@novastar/native/ChipType';
import MaxValue from '@novastar/native/MaxValue';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import { ScreenDriveTypeEnum } from '@novastar/native/ScreenDriveType';
import { makeStruct } from '@novastar/native/common';

import { AutoRefreshRate } from './AutoRefreshRate';
import { CanManualAdjustRefreshRate } from './ChipInherentProperties';
import {
  CaculateMaxloadSize,
  isValidScanBdProp,
  isValidStandardLedModuleProp,
} from './CommonCalculator';
import ScannerCapabilityICN2053 from './ScannerCapabilityICN2053';

export const OneParameterLen = 16;

export const AllParameterNumberLen = 128;

const baseRates = [50, 60, 75, 120, 48, 30, 85, 100, 24, 72, 25, 240, 144];
const rateOffsets = [0, -0.05, -0.1, 0.05, 0.1, 0.15, 0.2, 0.25];

/**
 * Decode the base refresh rate and the adjustment for its group of 16 mode codes.
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessorBase.dll — HWConfigAccessorBase.HWAccessorCalculator.GetRateFromRateType
 */
export const GetRateFromRateType = (rateType: AutoAdjustRefreshRateTypeEnum): number => {
  const baseRate = baseRates[rateType % 16] ?? 60;
  const offset = rateOffsets[Math.trunc(rateType / 16)] ?? 0;
  return baseRate + offset;
};

export const CheckIsModeSupport = (
  scanBdProperty: Readonly<ScanBoardProperty>,
  fieldRate: number,
): [boolean, ScanBoardProperty] => {
  if (!isValidScanBdProp(scanBdProperty)) throw new TypeError('Invalid ScanBoardProperty');
  const { StandardLedModuleProp, Width, Height } = scanBdProperty;
  if (!isValidStandardLedModuleProp(StandardLedModuleProp))
    throw new TypeError('Invalid StandardLedModuleProp');
  const { DriverChipType, ScreenDriveType, SerialColorNum } = StandardLedModuleProp;
  // ChipDataMaker.GetChipInfo <- skipped
  if (DriverChipType !== ChipTypeEnum.Chip_ICN2053) throw new Error('Not implemented');
  const result = { ...scanBdProperty };
  const scanBoardCapability = new ScannerCapabilityICN2053();
  scanBoardCapability.UpdateParameters(result, fieldRate);
  const k = ScreenDriveType === ScreenDriveTypeEnum.Serial ? SerialColorNum : 1;
  const { maxWidth, maxHeight } = CaculateMaxloadSize(
    result,
    scanBoardCapability.MaxLoadedPixels / k,
    MaxValue.MAX_SCANNER_AREA,
  );
  result.TotalUnitNum = scanBoardCapability.TotalUnitNumPerSubField;
  result.TotalGclkUnitNumPerScan = scanBoardCapability.TotalGclkUnitNumPerScan;
  result.LightTime = scanBoardCapability.LightTimePerSubField;
  result.LightTimeNum2 = scanBoardCapability.LightTimeNum2;
  return [maxWidth >= Width && maxHeight >= Height, result];
};

export const SetVariousScanBdRefreshRate = (
  scanBdProperty: Readonly<ScanBoardProperty>,
  isSmartMode: boolean,
): ReadonlyArray<Required<AutoAdjustRefreshRateParameters>> => {
  const { StandardLedModuleProp: { DriverChipType: chipType, ScanType: scanType } = {} } =
    scanBdProperty;
  if (chipType === undefined || scanType === undefined)
    throw new TypeError('Invalid ScanBoardProperty');
  return Object.values(AutoAdjustRefreshRateTypeEnum)
    .filter((value): value is AutoAdjustRefreshRateTypeEnum => typeof value === 'number')
    .map((rateType) => {
      let prop: ScanBoardProperty | undefined;
      const rateFromRateType = GetRateFromRateType(rateType);
      if (!isSmartMode) {
        if (CanManualAdjustRefreshRate(chipType, scanType)) {
          throw new Error('Not implemented');
        }
        const [isSupport, res] = CheckIsModeSupport(scanBdProperty, rateFromRateType);
        if (isSupport || res.TotalUnitNum - 3 >= res.ShiftUnitNum) prop = res;
      }
      const {
        TotalUnitNum,
        TotalGclkUnitNumPerScan,
        RefNumPerVs,
        GCLKRate,
        IsEnableTranCntNum,
        M1TranCntNum,
        M2TranCntNum,
        LightTime,
        LightTimeNum2,
      } = prop ?? scanBdProperty;
      return makeStruct(AutoAdjustRefreshRateParameters, {
        AdjustRateType: rateType,
        TotalUnitNum,
        TotalGclkUnitNumPerScan,
        RefNumPerVs,
        GCLKRate,
        IsEnableTranCntNum,
        M1TranCntNum,
        M2TranCntNum,
        LightTime,
        LightTimeNum2,
      });
    });
};

export const GetAutoRefreshRateBytesSeq = (
  autoRateParamList: ReadonlyArray<Required<AutoAdjustRefreshRateParameters>>,
): Buffer => {
  const buffer = Buffer.alloc(OneParameterLen * AllParameterNumberLen);
  autoRateParamList.forEach(({ AdjustRateType, ...props }) => {
    const data = new AutoRefreshRate(OneParameterLen);
    Object.assign(data, props);
    AutoRefreshRate.raw(data).copy(buffer, AdjustRateType * OneParameterLen);
  });
  return buffer;
};
