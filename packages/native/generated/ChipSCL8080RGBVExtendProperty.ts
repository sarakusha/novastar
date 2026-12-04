import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSCL8080ExtendProperty,
  ChipSCL8080ExtendPropertyEncoded,
} from './ChipSCL8080ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSCL8080RGBVExtendPropertyBase: t.Type<
  ChipSCL8080RGBVExtendPropertyBase,
  ChipSCL8080RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipSCL8080ExtendProperty, // #386
      GreenProperty: ChipSCL8080ExtendProperty, // #388
      BlueProperty: ChipSCL8080ExtendProperty, // #390
      VRedProperty: ChipSCL8080ExtendProperty, // #392
      ScanType: common.UInt8, // #398
      ChipLibVersion: common.UInt8, // #417
      IsAdvancedMode: common.Bool, // #419
      FirstDataLen: common.Int32, // #421
      FirstStartIndex: common.Int32, // #423
      FirstRegisterAddr: common.Int32, // #425
      SecondDataLen: common.Int32, // #427
      SecondStartIndex: common.Int32, // #429
      SecondRegisterAddr: common.Int32, // #431
      ThirdRegisterAddr: common.Int32, // #433
      ThirdDataLen: common.Int32, // #435
      ThirdDataStartIndex: common.Int32, // #437
      IsUseNewModule: common.Bool, // #439
    }),
  ],
  'ChipSCL8080RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8080RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSCL8080.decompiled.cs:381
 */
export const ChipSCL8080RGBVExtendProperty: t.Type<
  ChipSCL8080RGBVExtendProperty,
  ChipSCL8080RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSCL8080RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8080RGBVExtendProperty') }),
  ],
  'ChipSCL8080RGBVExtendProperty',
);
export interface ChipSCL8080RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSCL8080ExtendProperty;
  GreenProperty?: ChipSCL8080ExtendProperty;
  BlueProperty?: ChipSCL8080ExtendProperty;
  VRedProperty?: ChipSCL8080ExtendProperty;
  ScanType?: number;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  IsUseNewModule?: boolean;
}
export interface ChipSCL8080RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSCL8080ExtendPropertyEncoded;
  GreenProperty?: ChipSCL8080ExtendPropertyEncoded;
  BlueProperty?: ChipSCL8080ExtendPropertyEncoded;
  VRedProperty?: ChipSCL8080ExtendPropertyEncoded;
  ScanType?: number;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  IsUseNewModule?: boolean;
}
export interface ChipSCL8080RGBVExtendProperty extends ChipSCL8080RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8080RGBVExtendProperty';
}
export interface ChipSCL8080RGBVExtendPropertyEncoded extends ChipSCL8080RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSCL8080RGBVExtendProperty';
}
