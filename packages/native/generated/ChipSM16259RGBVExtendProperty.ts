import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16259ExtendProperty,
  ChipSM16259ExtendPropertyEncoded,
} from './ChipSM16259ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16259RGBVExtendPropertyBase: t.Type<
  ChipSM16259RGBVExtendPropertyBase,
  ChipSM16259RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipSM16259ExtendProperty, // #404
      GreenProperty: ChipSM16259ExtendProperty, // #406
      BlueProperty: ChipSM16259ExtendProperty, // #408
      VRedProperty: ChipSM16259ExtendProperty, // #410
      IsUseNewModule: common.Bool, // #434
      ChipLibVersion: common.UInt8, // #436
      FirstDataLen: common.Int32, // #579
      FirstStartIndex: common.Int32, // #581
      FirstRegisterAddr: common.Int32, // #583
    }),
  ],
  'ChipSM16259RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16259RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16259.decompiled.cs:393
 */
export const ChipSM16259RGBVExtendProperty: t.Type<
  ChipSM16259RGBVExtendProperty,
  ChipSM16259RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16259RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16259RGBVExtendProperty') }),
  ],
  'ChipSM16259RGBVExtendProperty',
);
export interface ChipSM16259RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipSM16259ExtendProperty;
  GreenProperty?: ChipSM16259ExtendProperty;
  BlueProperty?: ChipSM16259ExtendProperty;
  VRedProperty?: ChipSM16259ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipSM16259RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipSM16259ExtendPropertyEncoded;
  GreenProperty?: ChipSM16259ExtendPropertyEncoded;
  BlueProperty?: ChipSM16259ExtendPropertyEncoded;
  VRedProperty?: ChipSM16259ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
}
export interface ChipSM16259RGBVExtendProperty extends ChipSM16259RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16259RGBVExtendProperty';
}
export interface ChipSM16259RGBVExtendPropertyEncoded extends ChipSM16259RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16259RGBVExtendProperty';
}
