import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9758AExtendPropertyBase: t.Type<
  ChipMY9758AExtendPropertyBase,
  ChipMY9758AExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DCLKMode: common.UInt8, // #4403
      ScanNumber: common.UInt8, // #4416
      RefreshRate: common.UInt8, // #4429
      LowAshUniformity: common.UInt8, // #4442
      NonIntegerGrayScale: common.UInt8, // #4455
      GrayScaleUpgrade: common.UInt8, // #4468
      UplinkMode: common.UInt8, // #4481
      GCKDoubFrequency: common.UInt8, // #4494
      UpVanishingShadow: common.UInt8, // #4507
      VanishingShadowTime: common.UInt8, // #4519
      CompensateTime: common.UInt8, // #4531
      CrossEliminate: common.UInt8, // #4547
      DetectionPosition: common.UInt8, // #4563
      BlackEnergySaving: common.UInt8, // #4575
      DynamicEnergySaving: common.UInt8, // #4587
      CurrentSetting_1: common.UInt8, // #4599
      CurrentSetting_2: common.UInt8, // #4611
      FineTuning_3: common.UInt8, // #4623
      CurrentGain: common.UInt8, // #4635
      CurrentSetting_3: common.UInt8, // #4647
      ConductionMode: common.UInt8, // #4659
      Compensation_crude: common.UInt8, // #4671
      TimeSharing: common.UInt8, // #4683
      FirstCompensate: common.UInt8, // #4695
      CouplingOptimization: common.UInt8, // #4707
      SquareGhost: common.UInt8, // #4719
      DownVanishingShadow: common.UInt8, // #4731
      CompensationMode: common.UInt8, // #4743
      CouplingStrengthen: common.UInt8, // #4755
      FineTuning_2: common.UInt8, // #4767
      CompensationCapacity: common.UInt8, // #4779
      FineTuning_1: common.UInt8, // #4791
      Compensation_fine: common.UInt8, // #4803
      CrossEliminateBool: common.Bool,
    }),
  ],
  'ChipMY9758AExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9758AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMY9758A.decompiled.cs:4398
 */
export const ChipMY9758AExtendProperty: t.Type<
  ChipMY9758AExtendProperty,
  ChipMY9758AExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9758AExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9758AExtendProperty') }),
  ],
  'ChipMY9758AExtendProperty',
);
export interface ChipMY9758AExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  DCLKMode?: number;
  ScanNumber?: number;
  RefreshRate?: number;
  LowAshUniformity?: number;
  NonIntegerGrayScale?: number;
  GrayScaleUpgrade?: number;
  UplinkMode?: number;
  GCKDoubFrequency?: number;
  UpVanishingShadow?: number;
  VanishingShadowTime?: number;
  CompensateTime?: number;
  CrossEliminate?: number;
  DetectionPosition?: number;
  BlackEnergySaving?: number;
  DynamicEnergySaving?: number;
  CurrentSetting_1?: number;
  CurrentSetting_2?: number;
  FineTuning_3?: number;
  CurrentGain?: number;
  CurrentSetting_3?: number;
  ConductionMode?: number;
  Compensation_crude?: number;
  TimeSharing?: number;
  FirstCompensate?: number;
  CouplingOptimization?: number;
  SquareGhost?: number;
  DownVanishingShadow?: number;
  CompensationMode?: number;
  CouplingStrengthen?: number;
  FineTuning_2?: number;
  CompensationCapacity?: number;
  FineTuning_1?: number;
  Compensation_fine?: number;
  CrossEliminateBool?: boolean;
}
export interface ChipMY9758AExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  DCLKMode?: number;
  ScanNumber?: number;
  RefreshRate?: number;
  LowAshUniformity?: number;
  NonIntegerGrayScale?: number;
  GrayScaleUpgrade?: number;
  UplinkMode?: number;
  GCKDoubFrequency?: number;
  UpVanishingShadow?: number;
  VanishingShadowTime?: number;
  CompensateTime?: number;
  CrossEliminate?: number;
  DetectionPosition?: number;
  BlackEnergySaving?: number;
  DynamicEnergySaving?: number;
  CurrentSetting_1?: number;
  CurrentSetting_2?: number;
  FineTuning_3?: number;
  CurrentGain?: number;
  CurrentSetting_3?: number;
  ConductionMode?: number;
  Compensation_crude?: number;
  TimeSharing?: number;
  FirstCompensate?: number;
  CouplingOptimization?: number;
  SquareGhost?: number;
  DownVanishingShadow?: number;
  CompensationMode?: number;
  CouplingStrengthen?: number;
  FineTuning_2?: number;
  CompensationCapacity?: number;
  FineTuning_1?: number;
  Compensation_fine?: number;
  CrossEliminateBool?: boolean;
}
export interface ChipMY9758AExtendProperty extends ChipMY9758AExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9758AExtendProperty';
}
export interface ChipMY9758AExtendPropertyEncoded extends ChipMY9758AExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9758AExtendProperty';
}
