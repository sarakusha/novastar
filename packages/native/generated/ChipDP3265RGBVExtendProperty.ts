import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3265ExtendProperty,
  ChipDP3265ExtendPropertyEncoded,
} from './ChipDP3265ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3265RGBVExtendPropertyBase: t.Type<
  ChipDP3265RGBVExtendPropertyBase,
  ChipDP3265RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14, // #4391
      RefreshNum: common.Int32_32, // #4405
      MaxRefreshNum: common.Int32_64, // #4510
      GammaStepSize: common.UInt8_1, // #4512
      GammaMaxRatio: common.Numeric_1,
    }),
    t.partial({
      RedProperty: ChipDP3265ExtendProperty, // #4367
      GreenProperty: ChipDP3265ExtendProperty, // #4369
      BlueProperty: ChipDP3265ExtendProperty, // #4371
      VRedProperty: ChipDP3265ExtendProperty, // #4373
      RefreshNumPerVs: common.UInt8, // #4407
      LineGclkNum: common.UInt8, // #4409
      R: common.UInt8, // #4423
      BlackScreenDynamicEnergySaving: common.UInt8, // #4437
      HighGrayDataIndependentRefresh: common.UInt8, // #4451
      EnableToRemoveBadPoints: common.Bool, // #4465
      IsAdvancedMode: common.Bool, // #4479
      IsGammaDllMode: common.Bool, // #4491
      IsNewErrGain: common.Bool, // #4504
      IsUseNewModule: common.Bool, // #4506
      SpecialDataLen: common.Int32, // #4508
      SpecialRegisterAddr: common.UInt32, // #4526
      FourthDataLen: common.Int32, // #4540
      FourthStartIndex: common.Int32, // #4542
      FourthRegisterAddr: common.Int32, // #4544
      ErrRedGain: common.Int32, // #4617
      ErrGreenGain: common.Int32, // #4619
      ErrBlueGain: common.Int32, // #4621
      ErrVRedGain: common.Int32, // #4623
      ChipMemberIndex: common.Int32,
    }),
  ],
  'ChipDP3265RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3265RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3265.decompiled.cs:4362
 */
export const ChipDP3265RGBVExtendProperty: t.Type<
  ChipDP3265RGBVExtendProperty,
  ChipDP3265RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3265RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3265RGBVExtendProperty') }),
  ],
  'ChipDP3265RGBVExtendProperty',
);
export interface ChipDP3265RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipDP3265ExtendProperty;
  GreenProperty?: ChipDP3265ExtendProperty;
  BlueProperty?: ChipDP3265ExtendProperty;
  VRedProperty?: ChipDP3265ExtendProperty;
  RefreshNumPerVs?: number;
  RefreshNum: number;
  MaxRefreshNum: number;
  LineGclkNum?: number;
  R?: number;
  BlackScreenDynamicEnergySaving?: number;
  HighGrayDataIndependentRefresh?: number;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  IsNewErrGain?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GammaStepSize: number;
  GammaMaxRatio: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
  ChipMemberIndex?: number;
}
export interface ChipDP3265RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipDP3265ExtendPropertyEncoded;
  GreenProperty?: ChipDP3265ExtendPropertyEncoded;
  BlueProperty?: ChipDP3265ExtendPropertyEncoded;
  VRedProperty?: ChipDP3265ExtendPropertyEncoded;
  RefreshNumPerVs?: number;
  RefreshNum: number;
  MaxRefreshNum: number;
  LineGclkNum?: number;
  R?: number;
  BlackScreenDynamicEnergySaving?: number;
  HighGrayDataIndependentRefresh?: number;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  IsNewErrGain?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  GammaStepSize: number;
  GammaMaxRatio: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
  ChipMemberIndex?: number;
}
export interface ChipDP3265RGBVExtendProperty extends ChipDP3265RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3265RGBVExtendProperty';
}
export interface ChipDP3265RGBVExtendPropertyEncoded extends ChipDP3265RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3265RGBVExtendProperty';
}
