import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCNS7253ExtendProperty,
  ChipCNS7253ExtendPropertyEncoded,
} from './ChipCNS7253ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCNS7253RGBVExtendPropertyBase: t.Type<
  ChipCNS7253RGBVExtendPropertyBase,
  ChipCNS7253RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      CNS7253_R: ChipCNS7253ExtendProperty, // #327
      CNS7253_G: ChipCNS7253ExtendProperty, // #329
      CNS7253_B: ChipCNS7253ExtendProperty, // #331
      CNS7253_V: ChipCNS7253ExtendProperty, // #333
      IsUseNewModule: common.Bool, // #360
      IsStarSwipPoint: common.Bool, // #362
      FirstDataLen: common.Int32, // #376
      FirstStartIndex: common.Int32, // #378
      FirstRegisterAddr: common.Int32, // #380
      SecondDataLen: common.Int32, // #382
      SecondStartIndex: common.Int32, // #384
      SecondRegisterAddr: common.Int32, // #386
      ThirdDataLen: common.Int32, // #388
      ThirdDataStartIndex: common.Int32, // #390
      ThirdRegisterAddr: common.Int32, // #392
      FourthDataLen: common.Int32, // #394
      FourthStartIndex: common.Int32, // #396
      FourthRegisterAddr: common.Int32,
    }),
  ],
  'ChipCNS7253RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCNS7253RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCNS7253.decompiled.cs:322
 */
export const ChipCNS7253RGBVExtendProperty: t.Type<
  ChipCNS7253RGBVExtendProperty,
  ChipCNS7253RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCNS7253RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCNS7253RGBVExtendProperty') }),
  ],
  'ChipCNS7253RGBVExtendProperty',
);
export interface ChipCNS7253RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  CNS7253_R?: ChipCNS7253ExtendProperty;
  CNS7253_G?: ChipCNS7253ExtendProperty;
  CNS7253_B?: ChipCNS7253ExtendProperty;
  CNS7253_V?: ChipCNS7253ExtendProperty;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  IsStarSwipPoint?: boolean;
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
}
export interface ChipCNS7253RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  CNS7253_R?: ChipCNS7253ExtendPropertyEncoded;
  CNS7253_G?: ChipCNS7253ExtendPropertyEncoded;
  CNS7253_B?: ChipCNS7253ExtendPropertyEncoded;
  CNS7253_V?: ChipCNS7253ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  IsAdvancedMode: boolean;
  IsStarSwipPoint?: boolean;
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
}
export interface ChipCNS7253RGBVExtendProperty extends ChipCNS7253RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCNS7253RGBVExtendProperty';
}
export interface ChipCNS7253RGBVExtendPropertyEncoded extends ChipCNS7253RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCNS7253RGBVExtendProperty';
}
