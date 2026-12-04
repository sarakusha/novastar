import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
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
      DCLKMode: common.UInt8, // #4393
      ScanNumber: common.UInt8, // #4406
      RefreshRate: common.UInt8, // #4419
      LowAshUniformity: common.UInt8, // #4432
      NonIntegerGrayScale: common.UInt8, // #4445
      GrayScaleUpgrade: common.UInt8, // #4458
      UplinkMode: common.UInt8, // #4471
      GCKDoubFrequency: common.UInt8, // #4484
      UpVanishingShadow: common.UInt8, // #4497
      VanishingShadowTime: common.UInt8, // #4509
      CompensateTime: common.UInt8, // #4521
      CrossEliminate: common.UInt8, // #4537
      DetectionPosition: common.UInt8, // #4553
      BlackEnergySaving: common.UInt8, // #4565
      DynamicEnergySaving: common.UInt8, // #4577
      CurrentSetting_1: common.UInt8, // #4589
      CurrentSetting_2: common.UInt8, // #4601
      FineTuning_3: common.UInt8, // #4613
      CurrentGain: common.UInt8, // #4625
      CurrentSetting_3: common.UInt8, // #4637
      ConductionMode: common.UInt8, // #4649
      Compensation_crude: common.UInt8, // #4661
      TimeSharing: common.UInt8, // #4673
      FirstCompensate: common.UInt8, // #4685
      CouplingOptimization: common.UInt8, // #4697
      SquareGhost: common.UInt8, // #4709
      DownVanishingShadow: common.UInt8, // #4721
      CompensationMode: common.UInt8, // #4733
      CouplingStrengthen: common.UInt8, // #4745
      FineTuning_2: common.UInt8, // #4757
      CompensationCapacity: common.UInt8, // #4769
      FineTuning_1: common.UInt8, // #4781
      Compensation_fine: common.UInt8, // #4793
      CrossEliminateBool: common.Bool,
    }),
  ],
  'ChipMY9758AExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9758AExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMY9758A.decompiled.cs:4388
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
export type ChipMY9758AExtendPropertyBaseEncoded = ChipMY9758AExtendPropertyBase;
export interface ChipMY9758AExtendProperty extends ChipMY9758AExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9758AExtendProperty';
}
export type ChipMY9758AExtendPropertyEncoded = ChipMY9758AExtendProperty;
