import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD555BExtendProperty,
  ChipCFD555BExtendPropertyEncoded,
} from './ChipCFD555BExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD555BRGBVExtendPropertyBase: t.Type<
  ChipCFD555BRGBVExtendPropertyBase,
  ChipCFD555BRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD555BExtendProperty, // #3973
      GreenProperty: ChipCFD555BExtendProperty, // #3975
      BlueProperty: ChipCFD555BExtendProperty, // #3977
      VRedProperty: ChipCFD555BExtendProperty, // #3979
      IsOpenLowGrayOptimize: common.Bool, // #4018
      SubField: common.UInt8, // #4030
      GrayDepth: common.UInt8, // #4048
      IsAdvancedMode: common.Bool, // #4070
      IsUseNewModule: common.Bool, // #4082
      PLLFreqDivision: common.UInt8, // #4084
      PLLFreqDoubling: common.UInt8, // #4096
      OpenTestToZero: common.Bool, // #4108
      SpecialDataLen: common.Int32, // #4181
      SpecialRegisterAddr: common.UInt32, // #4183
    }),
  ],
  'ChipCFD555BRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555BRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555B.decompiled.cs:3970
 */
export const ChipCFD555BRGBVExtendProperty: t.Type<
  ChipCFD555BRGBVExtendProperty,
  ChipCFD555BRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD555BRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD555BRGBVExtendProperty') }),
  ],
  'ChipCFD555BRGBVExtendProperty',
);
export interface ChipCFD555BRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD555BExtendProperty;
  GreenProperty?: ChipCFD555BExtendProperty;
  BlueProperty?: ChipCFD555BExtendProperty;
  VRedProperty?: ChipCFD555BExtendProperty;
  IsOpenLowGrayOptimize?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  OpenTestToZero?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD555BRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD555BExtendPropertyEncoded;
  GreenProperty?: ChipCFD555BExtendPropertyEncoded;
  BlueProperty?: ChipCFD555BExtendPropertyEncoded;
  VRedProperty?: ChipCFD555BExtendPropertyEncoded;
  IsOpenLowGrayOptimize?: boolean;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  OpenTestToZero?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD555BRGBVExtendProperty extends ChipCFD555BRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD555BRGBVExtendProperty';
}
export interface ChipCFD555BRGBVExtendPropertyEncoded extends ChipCFD555BRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD555BRGBVExtendProperty';
}
