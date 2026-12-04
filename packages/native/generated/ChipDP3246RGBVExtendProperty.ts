import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3246ExtendProperty,
  ChipDP3246ExtendPropertyEncoded,
} from './ChipDP3246ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3246RGBVExtendPropertyBase: t.Type<
  ChipDP3246RGBVExtendPropertyBase,
  ChipDP3246RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipDP3246ExtendProperty, // #4743
      GreenProperty: ChipDP3246ExtendProperty, // #4745
      BlueProperty: ChipDP3246ExtendProperty, // #4747
      VRedProperty: ChipDP3246ExtendProperty, // #4749
      ClkDataTransMode: common.UInt8, // #4753
      BlackScreenEnergySaving: common.Bool, // #4767
      EnableToRemoveBadPoints: common.Bool, // #4781
      IsAdvancedMode: common.Bool, // #4795
      IsUseNewModule: common.Bool, // #4807
      ChipLibVersion: common.UInt8, // #4809
      FirstDataLen: common.Int32, // #4811
      FirstStartIndex: common.Int32, // #4813
      FirstRegisterAddr: common.Int32, // #4815
      SecondDataLen: common.Int32, // #4817
      SecondStartIndex: common.Int32, // #4819
      SecondRegisterAddr: common.Int32, // #4821
      ThirdDataLen: common.Int32, // #4823
      ThirdDataStartIndex: common.Int32, // #4825
      ThirdRegisterAddr: common.Int32, // #4827
      FourthDataLen: common.Int32, // #4829
      FourthStartIndex: common.Int32, // #4831
      FourthRegisterAddr: common.Int32, // #4833
      ErrRedGain: common.Int32, // #4906
      ErrGreenGain: common.Int32, // #4918
      ErrBlueGain: common.Int32, // #4930
      ErrVRedGain: common.Int32, // #4942
    }),
  ],
  'ChipDP3246RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246.decompiled.cs:4738
 */
export const ChipDP3246RGBVExtendProperty: t.Type<
  ChipDP3246RGBVExtendProperty,
  ChipDP3246RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3246RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246RGBVExtendProperty') }),
  ],
  'ChipDP3246RGBVExtendProperty',
);
export interface ChipDP3246RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3246ExtendProperty;
  GreenProperty?: ChipDP3246ExtendProperty;
  BlueProperty?: ChipDP3246ExtendProperty;
  VRedProperty?: ChipDP3246ExtendProperty;
  ClkDataTransMode?: number;
  BlackScreenEnergySaving?: boolean;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3246RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3246ExtendPropertyEncoded;
  GreenProperty?: ChipDP3246ExtendPropertyEncoded;
  BlueProperty?: ChipDP3246ExtendPropertyEncoded;
  VRedProperty?: ChipDP3246ExtendPropertyEncoded;
  ClkDataTransMode?: number;
  BlackScreenEnergySaving?: boolean;
  EnableToRemoveBadPoints?: boolean;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  SecondDataLen?: number;
  SecondStartIndex?: number;
  SecondRegisterAddr?: number;
  ThirdDataLen?: number;
  ThirdDataStartIndex?: number;
  ThirdRegisterAddr?: number;
  FourthDataLen?: number;
  FourthStartIndex?: number;
  FourthRegisterAddr?: number;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
}
export interface ChipDP3246RGBVExtendProperty extends ChipDP3246RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3246RGBVExtendProperty';
}
export interface ChipDP3246RGBVExtendPropertyEncoded extends ChipDP3246RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3246RGBVExtendProperty';
}
