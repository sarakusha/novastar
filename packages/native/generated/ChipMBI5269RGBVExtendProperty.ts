import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5269ExtendProperty,
  ChipMBI5269ExtendPropertyEncoded,
} from './ChipMBI5269ExtendProperty'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5269RGBVExtendPropertyBase: t.Type<
  ChipMBI5269RGBVExtendPropertyBase,
  ChipMBI5269RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_21,
    }),
    t.partial({
      RedProperty: ChipMBI5269ExtendProperty, // #4278
      GreenProperty: ChipMBI5269ExtendProperty, // #4280
      BlueProperty: ChipMBI5269ExtendProperty, // #4282
      VRedProperty: ChipMBI5269ExtendProperty, // #4284
      IsUseNewModule: common.Bool, // #4290
      ChipLibVersion: common.UInt8, // #4292
      SubField: common.UInt8, // #4294
      GrayDepth: common.UInt8, // #4333
      ScanCount: common.UInt8, // #4357
      HighAshouplingLevel: common.UInt8, // #4384
      HighAshouplingFront: common.UInt8, // #4398
      CompsentionTime: common.UInt16, // #4412
      FailureLEDElimination: common.Bool, // #4431
      GradientTransitionOptimizationTime: common.UInt16, // #4445
      P: common.UInt8, // #4464
      M: common.UInt8, // #4478
      N: common.UInt8, // #4492
      Div: common.UInt8, // #4506
      VrextVoltageEnable: common.Bool, // #4521
      IsAdvancedMode: common.Bool, // #4535
      DefaultRegisterType: common.UInt8, // #4547
      SpecialDataLen: common.Int32, // #4560
      SpecialRegisterAddr: common.UInt32, // #4562
      ChipMemberIndex: common.Int32, // #4645
      CurrentDecode: DecodeType,
    }),
  ],
  'ChipMBI5269RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5269RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5269.decompiled.cs:4273
 */
export const ChipMBI5269RGBVExtendProperty: t.Type<
  ChipMBI5269RGBVExtendProperty,
  ChipMBI5269RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5269RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5269RGBVExtendProperty') }),
  ],
  'ChipMBI5269RGBVExtendProperty',
);
export interface ChipMBI5269RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5269ExtendProperty;
  GreenProperty?: ChipMBI5269ExtendProperty;
  BlueProperty?: ChipMBI5269ExtendProperty;
  VRedProperty?: ChipMBI5269ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  HighAshouplingLevel?: number;
  HighAshouplingFront?: number;
  CompsentionTime?: number;
  FailureLEDElimination?: boolean;
  GradientTransitionOptimizationTime?: number;
  P?: number;
  M?: number;
  N?: number;
  Div?: number;
  VrextVoltageEnable?: boolean;
  IsAdvancedMode?: boolean;
  DefaultRegisterType?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  ChipMemberIndex?: number;
  CurrentDecode?: DecodeTypeEnum;
}
export interface ChipMBI5269RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5269ExtendPropertyEncoded;
  GreenProperty?: ChipMBI5269ExtendPropertyEncoded;
  BlueProperty?: ChipMBI5269ExtendPropertyEncoded;
  VRedProperty?: ChipMBI5269ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  HighAshouplingLevel?: number;
  HighAshouplingFront?: number;
  CompsentionTime?: number;
  FailureLEDElimination?: boolean;
  GradientTransitionOptimizationTime?: number;
  P?: number;
  M?: number;
  N?: number;
  Div?: number;
  VrextVoltageEnable?: boolean;
  IsAdvancedMode?: boolean;
  DefaultRegisterType?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  ChipMemberIndex?: number;
  CurrentDecode?: keyof typeof DecodeTypeEnum;
}
export interface ChipMBI5269RGBVExtendProperty extends ChipMBI5269RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5269RGBVExtendProperty';
}
export interface ChipMBI5269RGBVExtendPropertyEncoded extends ChipMBI5269RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5269RGBVExtendProperty';
}
