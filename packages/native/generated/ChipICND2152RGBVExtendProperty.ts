import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipICND2152ExtendProperty,
  ChipICND2152ExtendPropertyEncoded,
} from './ChipICND2152ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipICND2152RGBVExtendPropertyBase: t.Type<
  ChipICND2152RGBVExtendPropertyBase,
  ChipICND2152RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_6,
    }),
    t.partial({
      RedProperty: ChipICND2152ExtendProperty, // #215
      GreenProperty: ChipICND2152ExtendProperty, // #217
      BlueProperty: ChipICND2152ExtendProperty, // #219
      VRedProperty: ChipICND2152ExtendProperty, // #230
      SpecialRegisterAddr: common.UInt32, // #236
      IsUseNewModule: common.Bool, // #238
      ChipLibVersion: common.UInt8, // #240
      RefNumPerVs: common.Int32, // #258
      SubField: common.UInt8, // #277
      LowGrayUniformity: common.Bool, // #292
      BlackScreenEnergyConservation: common.Bool, // #306
      IsAdvancedMode: common.Bool, // #323
      RemoveBadPointsRedGain: common.UInt8, // #335
      RemoveBadPointsGreenGain: common.UInt8, // #347
      RemoveBadPointsBlueGain: common.UInt8, // #359
      RemoveBadPointEnable: common.Bool, // #371
      SpecialDataLen: common.Int32, // #385
      SepcialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipICND2152RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipICND2152RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipICND2152.decompiled.cs:212
 */
export const ChipICND2152RGBVExtendProperty: t.Type<
  ChipICND2152RGBVExtendProperty,
  ChipICND2152RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipICND2152RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipICND2152RGBVExtendProperty') }),
  ],
  'ChipICND2152RGBVExtendProperty',
);
export interface ChipICND2152RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipICND2152ExtendProperty;
  GreenProperty?: ChipICND2152ExtendProperty;
  BlueProperty?: ChipICND2152ExtendProperty;
  VRedProperty?: ChipICND2152ExtendProperty;
  REG_LENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  SubField?: number;
  LowGrayUniformity?: boolean;
  BlackScreenEnergyConservation?: boolean;
  IsAdvancedMode?: boolean;
  RemoveBadPointsRedGain?: number;
  RemoveBadPointsGreenGain?: number;
  RemoveBadPointsBlueGain?: number;
  RemoveBadPointEnable?: boolean;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
}
export interface ChipICND2152RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipICND2152ExtendPropertyEncoded;
  GreenProperty?: ChipICND2152ExtendPropertyEncoded;
  BlueProperty?: ChipICND2152ExtendPropertyEncoded;
  VRedProperty?: ChipICND2152ExtendPropertyEncoded;
  REG_LENGTH: number;
  SpecialRegisterAddr?: number;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  RefNumPerVs?: number;
  SubField?: number;
  LowGrayUniformity?: boolean;
  BlackScreenEnergyConservation?: boolean;
  IsAdvancedMode?: boolean;
  RemoveBadPointsRedGain?: number;
  RemoveBadPointsGreenGain?: number;
  RemoveBadPointsBlueGain?: number;
  RemoveBadPointEnable?: boolean;
  SpecialDataLen?: number;
  SepcialRegisterAddr?: number;
}
export interface ChipICND2152RGBVExtendProperty extends ChipICND2152RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipICND2152RGBVExtendProperty';
}
export interface ChipICND2152RGBVExtendPropertyEncoded extends ChipICND2152RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipICND2152RGBVExtendProperty';
}
