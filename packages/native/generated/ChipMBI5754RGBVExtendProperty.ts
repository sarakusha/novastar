import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5754ExtendProperty,
  ChipMBI5754ExtendPropertyEncoded,
} from './ChipMBI5754ExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5754RGBVExtendPropertyBase: t.Type<
  ChipMBI5754RGBVExtendPropertyBase,
  ChipMBI5754RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_16,
    }),
    t.partial({
      RedProperty: ChipMBI5754ExtendProperty, // #305
      GreenProperty: ChipMBI5754ExtendProperty, // #307
      BlueProperty: ChipMBI5754ExtendProperty, // #309
      VRedProperty: ChipMBI5754ExtendProperty, // #311
      IsUseNewModule: common.Bool, // #323
      ChipLibVersion: common.UInt8, // #325
      PointDetectParameter, // #408
      FailureLEDElimination: common.Bool, // #420
      GclkAddedNumer: common.UInt8, // #434
      EnGCLKMutiRate: common.Bool, // #448
      SubField: common.UInt8, // #462
      GrayDepth: common.UInt8, // #476
      ScanCount: common.UInt8, // #503
      IsAdvancedMode: common.Bool, // #520
      SpecialDataLen: common.Int32, // #532
      SpecialRegisterAddr: common.UInt32, // #534
      FirstDataLen: common.Int32, // #536
      FirstStartIndex: common.Int32, // #538
      FirstRegisterAddr: common.Int32, // #540
      ThirdDataLen: common.Int32,
    }),
  ],
  'ChipMBI5754RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5754RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5754.decompiled.cs:300
 */
export const ChipMBI5754RGBVExtendProperty: t.Type<
  ChipMBI5754RGBVExtendProperty,
  ChipMBI5754RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5754RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5754RGBVExtendProperty') }),
  ],
  'ChipMBI5754RGBVExtendProperty',
);
export interface ChipMBI5754RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5754ExtendProperty;
  GreenProperty?: ChipMBI5754ExtendProperty;
  BlueProperty?: ChipMBI5754ExtendProperty;
  VRedProperty?: ChipMBI5754ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  PointDetectParameter?: PointDetectParameter;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
}
export interface ChipMBI5754RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5754ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5754ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5754ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5754ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  IsAdvancedMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
}
export interface ChipMBI5754RGBVExtendProperty extends ChipMBI5754RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5754RGBVExtendProperty';
}
export interface ChipMBI5754RGBVExtendPropertyEncoded extends ChipMBI5754RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5754RGBVExtendProperty';
}
