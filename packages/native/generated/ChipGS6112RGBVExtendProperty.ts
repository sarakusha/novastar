import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipGS6112ExtendProperty,
  ChipGS6112ExtendPropertyEncoded,
} from './ChipGS6112ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipGS6112RGBVExtendPropertyBase: t.Type<
  ChipGS6112RGBVExtendPropertyBase,
  ChipGS6112RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipGS6112ExtendProperty, // #1396
      GreenProperty: ChipGS6112ExtendProperty, // #1398
      BlueProperty: ChipGS6112ExtendProperty, // #1400
      VRedProperty: ChipGS6112ExtendProperty, // #1402
      ChipLibVersion: common.UInt8, // #1454
      IsUseNewModule: common.Bool, // #1456
      ShifNum: common.Int32, // #1458
      IsSupportGhostClear: common.Bool, // #1548
      FirstDataLen: common.Int32, // #1635
      FirstStartIndex: common.Int32, // #1638
    }),
  ],
  'ChipGS6112RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipGS6112RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipGS6112.decompiled.cs:1387
 */
export const ChipGS6112RGBVExtendProperty: t.Type<
  ChipGS6112RGBVExtendProperty,
  ChipGS6112RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipGS6112RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipGS6112RGBVExtendProperty') }),
  ],
  'ChipGS6112RGBVExtendProperty',
);
export interface ChipGS6112RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipGS6112ExtendProperty;
  GreenProperty?: ChipGS6112ExtendProperty;
  BlueProperty?: ChipGS6112ExtendProperty;
  VRedProperty?: ChipGS6112ExtendProperty;
  ChipLibVersion?: number;
  IsUseNewModule?: boolean;
  ShifNum?: number;
  IsSupportGhostClear?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
}
export interface ChipGS6112RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipGS6112ExtendPropertyEncoded;
  GreenProperty?: ChipGS6112ExtendPropertyEncoded;
  BlueProperty?: ChipGS6112ExtendPropertyEncoded;
  VRedProperty?: ChipGS6112ExtendPropertyEncoded;
  ChipLibVersion?: number;
  IsUseNewModule?: boolean;
  ShifNum?: number;
  IsSupportGhostClear?: boolean;
  FirstDataLen?: number;
  FirstStartIndex?: number;
}
export interface ChipGS6112RGBVExtendProperty extends ChipGS6112RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipGS6112RGBVExtendProperty';
}
export interface ChipGS6112RGBVExtendPropertyEncoded extends ChipGS6112RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipGS6112RGBVExtendProperty';
}
