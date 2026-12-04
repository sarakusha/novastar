import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16389ExtendProperty,
  ChipSM16389ExtendPropertyEncoded,
} from './ChipSM16389ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16389RGBVExtendPropertyBase: t.Type<
  ChipSM16389RGBVExtendPropertyBase,
  ChipSM16389RGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34,
    }),
    t.partial({
      RedProperty: ChipSM16389ExtendProperty, // #1299
      GreenProperty: ChipSM16389ExtendProperty, // #1301
      BlueProperty: ChipSM16389ExtendProperty, // #1303
      VRedProperty: ChipSM16389ExtendProperty, // #1305
      IsUseNewModule: common.Bool, // #1311
      ChipLibVersion: common.UInt8, // #1313
      IsAdvancedMode: common.Bool, // #1331
      IsGammaDllMode: common.Bool, // #1343
      TestGain: common.UInt8, // #1356
      IsErrOpen: common.Bool, // #1368
      SpecialDataLen: common.Int32, // #1380
      SpecialRegisterAddr: common.UInt32, // #1382
      LittlePeriodCount: common.UInt8, // #1384
      RefreshMagnificationP1: common.UInt8, // #1402
      RefreshMagnificationP2: common.UInt8, // #1424
      RefreshMagnificationP3: common.UInt8, // #1446
      LineScanGrayScale: common.Int32,
    }),
  ],
  'ChipSM16389RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16389RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16389.decompiled.cs:1296
 */
export const ChipSM16389RGBVExtendProperty: t.Type<
  ChipSM16389RGBVExtendProperty,
  ChipSM16389RGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16389RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16389RGBVExtendProperty') }),
  ],
  'ChipSM16389RGBVExtendProperty',
);
export interface ChipSM16389RGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipSM16389ExtendProperty;
  GreenProperty?: ChipSM16389ExtendProperty;
  BlueProperty?: ChipSM16389ExtendProperty;
  VRedProperty?: ChipSM16389ExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  TestGain?: number;
  IsErrOpen?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  LittlePeriodCount?: number;
  RefreshMagnificationP1?: number;
  RefreshMagnificationP2?: number;
  RefreshMagnificationP3?: number;
  LineScanGrayScale?: number;
}
export interface ChipSM16389RGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipSM16389ExtendPropertyEncoded;
  GreenProperty?: ChipSM16389ExtendPropertyEncoded;
  BlueProperty?: ChipSM16389ExtendPropertyEncoded;
  VRedProperty?: ChipSM16389ExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  TestGain?: number;
  IsErrOpen?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  LittlePeriodCount?: number;
  RefreshMagnificationP1?: number;
  RefreshMagnificationP2?: number;
  RefreshMagnificationP3?: number;
  LineScanGrayScale?: number;
}
export interface ChipSM16389RGBVExtendProperty extends ChipSM16389RGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16389RGBVExtendProperty';
}
export interface ChipSM16389RGBVExtendPropertyEncoded extends ChipSM16389RGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16389RGBVExtendProperty';
}
