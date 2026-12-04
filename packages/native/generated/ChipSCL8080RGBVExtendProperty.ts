import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSCL8080ExtendProperty } from './ChipSCL8080ExtendProperty'; // import
export const ChipSCL8080RGBVExtendPropertyBase = t.intersection(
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
export const ChipSCL8080RGBVExtendProperty = t.intersection(
  [
    ChipSCL8080RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8080RGBVExtendProperty') }),
  ],
  'ChipSCL8080RGBVExtendProperty',
);
export interface ChipSCL8080RGBVExtendProperty extends t.TypeOf<
  typeof ChipSCL8080RGBVExtendProperty
> {
  RedProperty?: ChipSCL8080ExtendProperty;
  GreenProperty?: ChipSCL8080ExtendProperty;
  BlueProperty?: ChipSCL8080ExtendProperty;
  VRedProperty?: ChipSCL8080ExtendProperty;
}
