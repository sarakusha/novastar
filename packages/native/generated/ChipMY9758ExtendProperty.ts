import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipMY9758ExtendPropertyBase = t.intersection(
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
 * @see Automatically generated from ../decompiled/Nova.LCT.ChipMY9758.decompiled.cs:1012
 */
export const ChipMY9758ExtendProperty = t.intersection(
  [
    ChipMY9758ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMY9758ExtendProperty') }),
  ],
  'ChipMY9758ExtendProperty',
);
export interface ChipMY9758ExtendProperty extends t.TypeOf<typeof ChipMY9758ExtendProperty> {}
