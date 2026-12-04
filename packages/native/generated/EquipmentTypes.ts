import EnumFromString from '../lib/common/EnumFromString';
/** @category Enums */
export enum EquipmentTypesEnum {
  FirstScaleDevice,
  Scanner,
  FunctionCard,
  Distributor,
  Sender3D,
}
/**
 * Codec for {@link EquipmentTypesEnum}
 * @category Codecs
 * @see Automatically generated from ../decompiled/TGDataManager.decompiled.cs:574
 */
export const EquipmentTypes = EnumFromString(EquipmentTypesEnum, 'EquipmentTypes');
