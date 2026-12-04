import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipMBI5269ExtendProperty } from './ChipMBI5269ExtendProperty'; // import
import { DecodeType, DecodeTypeEnum } from './DecodeType'; // import
export const ChipMBI5269RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_21,
    }),
    t.partial({
      RedProperty: ChipMBI5269ExtendProperty, // #4255
      GreenProperty: ChipMBI5269ExtendProperty, // #4257
      BlueProperty: ChipMBI5269ExtendProperty, // #4259
      VRedProperty: ChipMBI5269ExtendProperty, // #4261
      IsUseNewModule: common.Bool, // #4267
      ChipLibVersion: common.UInt8, // #4269
      SubField: common.UInt8, // #4271
      GrayDepth: common.UInt8, // #4310
      ScanCount: common.UInt8, // #4334
      HighAshouplingLevel: common.UInt8, // #4361
      HighAshouplingFront: common.UInt8, // #4375
      CompsentionTime: common.UInt16, // #4389
      FailureLEDElimination: common.Bool, // #4408
      GradientTransitionOptimizationTime: common.UInt16, // #4422
      P: common.UInt8, // #4441
      M: common.UInt8, // #4455
      N: common.UInt8, // #4469
      Div: common.UInt8, // #4483
      VrextVoltageEnable: common.Bool, // #4498
      IsAdvancedMode: common.Bool, // #4512
      DefaultRegisterType: common.UInt8, // #4524
      SpecialDataLen: common.Int32, // #4537
      SpecialRegisterAddr: common.UInt32, // #4539
      ChipMemberIndex: common.Int32, // #4622
      CurrentDecode: DecodeType,
    }),
  ],
  'ChipMBI5269RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5269RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5269.decompiled.cs:4248
 */
export const ChipMBI5269RGBVExtendProperty = t.intersection(
  [
    ChipMBI5269RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5269RGBVExtendProperty') }),
  ],
  'ChipMBI5269RGBVExtendProperty',
);
export interface ChipMBI5269RGBVExtendProperty extends t.TypeOf<
  typeof ChipMBI5269RGBVExtendProperty
> {
  RedProperty?: ChipMBI5269ExtendProperty;
  GreenProperty?: ChipMBI5269ExtendProperty;
  BlueProperty?: ChipMBI5269ExtendProperty;
  VRedProperty?: ChipMBI5269ExtendProperty;
  CurrentDecode?: DecodeTypeEnum;
}
