import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey';
export const ChipSCL8060ExtendPropertyBase: t.Type<
  ChipSCL8060ExtendPropertyBase,
  ChipSCL8060ExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      EnLEDOpenShortDet: common.UInt8_3, // #60844
      LongWaitB: common.Bool_true,
    }),
    t.partial({
      RedDtVoltage: common.Bool, // #60688
      GreenDtVoltage: common.Bool, // #60701
      BlueDtVoltage: common.Bool, // #60714
      AnodeSideFastCharge: common.UInt8, // #60727
      DeadTimeGCLKVsync: common.UInt8, // #60753
      SLowFrame: common.Bool, // #60766
      OutPutCurRange: common.Bool, // #60779
      F50_25Hz: common.Bool, // #60792
      Dtbig: common.Bool, // #60805
      GclkSkewValue: common.UInt8, // #60818
      EnLEDShortProtect: common.Bool, // #60831
      GclkE1A0A2Source: common.Bool, // #60857
      EnOverTemprDect: common.Bool, // #60870
      GrayScaleMode: common.Bool,
    }),
  ],
  'ChipSCL8060ExtendPropertyBase',
);
/**
 * Codec for {@link ChipSCL8060ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:60654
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
export type ChipSCL8060ExtendPropertyBaseEncoded = ChipSCL8060ExtendPropertyBase;
export interface ChipSCL8060ExtendProperty extends ChipSCL8060ExtendPropertyBase {
  '@_xsi:type'?: 'ChipSCL8060ExtendProperty';
}
export type ChipSCL8060ExtendPropertyEncoded = ChipSCL8060ExtendProperty;
