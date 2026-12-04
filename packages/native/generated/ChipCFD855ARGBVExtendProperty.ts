import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipCFD855AExtendProperty,
  ChipCFD855AExtendPropertyEncoded,
} from './ChipCFD855AExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipCFD855ARGBVExtendPropertyBase: t.Type<
  ChipCFD855ARGBVExtendPropertyBase,
  ChipCFD855ARGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipCFD855AExtendProperty, // #3590
      GreenProperty: ChipCFD855AExtendProperty, // #3592
      BlueProperty: ChipCFD855AExtendProperty, // #3594
      VRedProperty: ChipCFD855AExtendProperty, // #3596
      SubField: common.UInt8, // #3617
      GrayDepth: common.UInt8, // #3629
      IsAdvancedMode: common.Bool, // #3670
      IsUseNewModule: common.Bool, // #3682
      SpecialDataLen: common.Int32, // #3745
      SpecialRegisterAddr: common.UInt32, // #3747
      PointDetectParameter, // #3749
    }),
  ],
  'ChipCFD855ARGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipCFD855ARGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipCFD855A.decompiled.cs:3587
 */
export const ChipCFD855ARGBVExtendProperty: t.Type<
  ChipCFD855ARGBVExtendProperty,
  ChipCFD855ARGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipCFD855ARGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipCFD855ARGBVExtendProperty') }),
  ],
  'ChipCFD855ARGBVExtendProperty',
);
export interface ChipCFD855ARGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipCFD855AExtendProperty;
  GreenProperty?: ChipCFD855AExtendProperty;
  BlueProperty?: ChipCFD855AExtendProperty;
  VRedProperty?: ChipCFD855AExtendProperty;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipCFD855ARGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipCFD855AExtendPropertyEncoded;
  GreenProperty?: ChipCFD855AExtendPropertyEncoded;
  BlueProperty?: ChipCFD855AExtendPropertyEncoded;
  VRedProperty?: ChipCFD855AExtendPropertyEncoded;
  SubField?: number;
  GrayDepth?: number;
  IsAdvancedMode?: boolean;
  IsUseNewModule?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipCFD855ARGBVExtendProperty extends ChipCFD855ARGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipCFD855ARGBVExtendProperty';
}
export interface ChipCFD855ARGBVExtendPropertyEncoded extends ChipCFD855ARGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipCFD855ARGBVExtendProperty';
}
