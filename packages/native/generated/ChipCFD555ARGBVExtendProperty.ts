import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD555AExtendProperty,
  ChipCFD555AExtendPropertyEncoded,
} from './ChipCFD555AExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD555ARGBVExtendPropertyBase: t.Type<
  ChipCFD555ARGBVExtendPropertyBase,
  ChipCFD555ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD555AExtendProperty, // #4927
      GreenProperty: ChipCFD555AExtendProperty, // #4929
      BlueProperty: ChipCFD555AExtendProperty, // #4931
      VRedProperty: ChipCFD555AExtendProperty, // #4933
      SubField: common.UInt8, // #4958
      GrayDepth: common.UInt8, // #4979
      IsAdvancedMode: common.Bool, // #5003
      IsUseNewModule: common.Bool, // #5015
      PLLFreqDivision: common.UInt8, // #5017
      PLLFreqDoubling: common.UInt8, // #5031
      SpecialDataLen: common.Int32, // #5116
      SpecialRegisterAddr: common.UInt32, // #5118
    }),
  ],
  'ChipCFD555ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD555ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD555A.decompiled.cs:4922
 */
export const ChipCFD555ARGBVExtendProperty: t.Type<
  ChipCFD555ARGBVExtendProperty,
  ChipCFD555ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD555ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD555ARGBVExtendProperty') }),
  ],
  'ChipCFD555ARGBVExtendProperty',
);
export interface ChipCFD555ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD555AExtendProperty;
  GreenProperty?: ChipCFD555AExtendProperty;
  BlueProperty?: ChipCFD555AExtendProperty;
  VRedProperty?: ChipCFD555AExtendProperty;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD555ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD555AExtendPropertyEncoded;
  GreenProperty?: ChipCFD555AExtendPropertyEncoded;
  BlueProperty?: ChipCFD555AExtendPropertyEncoded;
  VRedProperty?: ChipCFD555AExtendPropertyEncoded;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  PLLFreqDivision?: number;
  PLLFreqDoubling?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipCFD555ARGBVExtendProperty extends ChipCFD555ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD555ARGBVExtendProperty';
}
export interface ChipCFD555ARGBVExtendPropertyEncoded extends ChipCFD555ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD555ARGBVExtendProperty';
}
