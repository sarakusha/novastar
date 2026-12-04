import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSCL8060ExtendPropertyBase: t.Type<
  ChipSCL8060ExtendPropertyBase,
  ChipSCL8060ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      EnLEDOpenShortDet: common.UInt8_3, // #63235
      LongWaitB: common.Bool_true,
    }),
    t.partial({
      RedDtVoltage: common.Bool, // #63079
      GreenDtVoltage: common.Bool, // #63092
      BlueDtVoltage: common.Bool, // #63105
      AnodeSideFastCharge: common.UInt8, // #63118
      DeadTimeGCLKVsync: common.UInt8, // #63144
      SLowFrame: common.Bool, // #63157
      OutPutCurRange: common.Bool, // #63170
      F50_25Hz: common.Bool, // #63183
      Dtbig: common.Bool, // #63196
      GclkSkewValue: common.UInt8, // #63209
      EnLEDShortProtect: common.Bool, // #63222
      GclkE1A0A2Source: common.Bool, // #63248
      EnOverTemprDect: common.Bool, // #63261
      GrayScaleMode: common.Bool,
    }),
  ],
  'ChipSCL8060ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8060ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:63046
 */
export const ChipSCL8060ExtendProperty: t.Type<
  ChipSCL8060ExtendProperty,
  ChipSCL8060ExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSCL8060ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSCL8060ExtendProperty') }),
  ],
  'ChipSCL8060ExtendProperty',
);
export interface ChipSCL8060ExtendPropertyBase extends ChipBaseExtendPropey {
  RedDtVoltage?: boolean;
  GreenDtVoltage?: boolean;
  BlueDtVoltage?: boolean;
  AnodeSideFastCharge?: number;
  DeadTimeGCLKVsync?: number;
  EnLEDOpenShortDet: number;
  SLowFrame?: boolean;
  OutPutCurRange?: boolean;
  F50_25Hz?: boolean;
  Dtbig?: boolean;
  GclkSkewValue?: number;
  EnLEDShortProtect?: boolean;
  GclkE1A0A2Source?: boolean;
  LongWaitB: boolean;
  EnOverTemprDect?: boolean;
  GrayScaleMode?: boolean;
}
export interface ChipSCL8060ExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedDtVoltage?: boolean;
  GreenDtVoltage?: boolean;
  BlueDtVoltage?: boolean;
  AnodeSideFastCharge?: number;
  DeadTimeGCLKVsync?: number;
  EnLEDOpenShortDet: number;
  SLowFrame?: boolean;
  OutPutCurRange?: boolean;
  F50_25Hz?: boolean;
  Dtbig?: boolean;
  GclkSkewValue?: number;
  EnLEDShortProtect?: boolean;
  GclkE1A0A2Source?: boolean;
  LongWaitB: boolean;
  EnOverTemprDect?: boolean;
  GrayScaleMode?: boolean;
}
export interface ChipSCL8060ExtendProperty extends ChipSCL8060ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8060ExtendProperty';
}
export interface ChipSCL8060ExtendPropertyEncoded extends ChipSCL8060ExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSCL8060ExtendProperty';
}
