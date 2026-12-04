import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMY9758ExtendPropertyBase: t.Type<
  ChipMY9758ExtendPropertyBase,
  ChipMY9758ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      RegisterArray: common.XMLArray(common.UInt16, 'ushort'),
    }),
    t.partial({
      DCLKMode: common.UInt8, // #1018
      ScanNumber: common.UInt8, // #1030
      RefreshRate: common.UInt8, // #1042
      ScanningSequence: common.UInt8, // #1054
      LowAshUniformity: common.UInt8, // #1066
      NonIntegerGrayScale: common.UInt8, // #1078
      GrayScaleUpgrade: common.UInt8, // #1090
      UplinkMode: common.UInt8, // #1102
      GCKDoubFrequency: common.UInt8, // #1114
      UpVanishingShadow: common.UInt8, // #1126
      VanishingShadowTime: common.UInt8, // #1138
      CompensateTime: common.UInt8, // #1150
      CrossEliminate: common.UInt8, // #1162
      DetectionPosition: common.UInt8, // #1178
      BlackEnergySaving: common.UInt8, // #1190
      DynamicEnergySaving: common.UInt8, // #1202
      CurrentSetting_1: common.UInt8, // #1214
      CurrentSetting_2: common.UInt8, // #1226
      FineTuning_3: common.UInt8, // #1238
      CurrentGain: common.UInt8, // #1250
      CurrentSetting_3: common.UInt8, // #1262
      ConductionMode: common.UInt8, // #1274
      Compensation_crude: common.UInt8, // #1286
      TimeSharing: common.UInt8, // #1298
      FirstCompensate: common.UInt8, // #1310
      CouplingOptimization: common.UInt8, // #1322
      SquareGhost: common.UInt8, // #1334
      DownVanishingShadow: common.UInt8, // #1346
      CompensationMode: common.UInt8, // #1358
      CouplingStrengthen: common.UInt8, // #1370
      FineTuning_2: common.UInt8, // #1382
      CompensationCapacity: common.UInt8, // #1394
      FineTuning_1: common.UInt8, // #1406
      Compensation_fine: common.UInt8, // #1418
      CrossEliminateBool: common.Bool,
    }),
  ],
  'ChipMY9758ExtendPropertyBase',
);
/**
 * Codec for {@link ChipMY9758ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.ChipMY9758.decompiled.cs:1013
 */
export const ChipMY9758ExtendProperty: t.Type<
  ChipMY9758ExtendProperty,
  ChipMY9758ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMY9758ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9758ExtendProperty') }),
  ],
  'ChipMY9758ExtendProperty',
);
export interface ChipMY9758ExtendPropertyBase extends ChipBaseExtendPropey {
  RegisterArray: number[];
  DCLKMode?: number;
  ScanNumber?: number;
  RefreshRate?: number;
  ScanningSequence?: number;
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
export interface ChipMY9758ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RegisterArray: number[];
  DCLKMode?: number;
  ScanNumber?: number;
  RefreshRate?: number;
  ScanningSequence?: number;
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
export interface ChipMY9758ExtendProperty extends ChipMY9758ExtendPropertyBase {
  '@_xsi:type'?: 'ChipMY9758ExtendProperty';
}
export interface ChipMY9758ExtendPropertyEncoded extends ChipMY9758ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMY9758ExtendProperty';
}
