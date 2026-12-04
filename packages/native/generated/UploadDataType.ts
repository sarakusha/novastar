import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum UploadDataTypeEnum {
  CalibrationData = 1,
  BrightDarkLineData = 2,
  WLightCalibrationCoefficient = 3,
  FpgaProgramFile = 4,
  McuProgramFile = 5,
  FourByteLogicalTableData = 6,
  ThreeBytePhysicalTableData = 8,
}
/**
 * Codec for {@link UploadDataTypeEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/TGDataManager.decompiled.cs:592
 */
export const UploadDataType = EnumFromString(UploadDataTypeEnum, 'UploadDataType');
