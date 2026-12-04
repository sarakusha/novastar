import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipSM16389SFExtendProperty,
  ChipSM16389SFExtendPropertyEncoded,
} from './ChipSM16389SFExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipSM16389SFRGBVExtendPropertyBase: t.Type<
  ChipSM16389SFRGBVExtendPropertyBase,
  ChipSM16389SFRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_34,
    }),
    t.partial({
      RedProperty: ChipSM16389SFExtendProperty, // #395
      GreenProperty: ChipSM16389SFExtendProperty, // #397
      BlueProperty: ChipSM16389SFExtendProperty, // #399
      VRedProperty: ChipSM16389SFExtendProperty, // #401
      IsUseNewModule: common.Bool, // #407
      ChipLibVersion: common.UInt8, // #409
      IsAdvancedMode: common.Bool, // #427
      TestGain: common.UInt8, // #439
      IsErrOpen: common.Bool, // #451
      SpecialDataLen: common.Int32, // #463
      SpecialRegisterAddr: common.UInt32, // #465
      LittlePeriodCount: common.UInt8, // #467
      RefreshMagnificationP1: common.UInt8, // #485
      RefreshMagnificationP2: common.UInt8, // #507
      RefreshMagnificationP3: common.UInt8, // #529
      LineScanGrayScale: common.Int32, // #560
      IsGammaDllMode: common.Bool, // #581
      ErrRedGain: common.Int32, // #675
      ErrGreenGain: common.Int32, // #687
      ErrBlueGain: common.Int32, // #699
      ErrVRedGain: common.Int32, // #711
      PointDetectParameter,
    }),
  ],
  'ChipSM16389SFRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16389SFRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16389SF.decompiled.cs:392
 */
export const ChipSM16389SFRGBVExtendProperty: t.Type<
  ChipSM16389SFRGBVExtendProperty,
  ChipSM16389SFRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipSM16389SFRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16389SFRGBVExtendProperty') }),
  ],
  'ChipSM16389SFRGBVExtendProperty',
);
export interface ChipSM16389SFRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipSM16389SFExtendProperty;
  GreenProperty?: ChipSM16389SFExtendProperty;
  BlueProperty?: ChipSM16389SFExtendProperty;
  VRedProperty?: ChipSM16389SFExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  TestGain?: number;
  IsErrOpen?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  LittlePeriodCount?: number;
  RefreshMagnificationP1?: number;
  RefreshMagnificationP2?: number;
  RefreshMagnificationP3?: number;
  LineScanGrayScale?: number;
  IsGammaDllMode?: boolean;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipSM16389SFRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipSM16389SFExtendPropertyEncoded;
  GreenProperty?: ChipSM16389SFExtendPropertyEncoded;
  BlueProperty?: ChipSM16389SFExtendPropertyEncoded;
  VRedProperty?: ChipSM16389SFExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode?: boolean;
  TestGain?: number;
  IsErrOpen?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  LittlePeriodCount?: number;
  RefreshMagnificationP1?: number;
  RefreshMagnificationP2?: number;
  RefreshMagnificationP3?: number;
  LineScanGrayScale?: number;
  IsGammaDllMode?: boolean;
  ErrRedGain?: number;
  ErrGreenGain?: number;
  ErrBlueGain?: number;
  ErrVRedGain?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipSM16389SFRGBVExtendProperty extends ChipSM16389SFRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipSM16389SFRGBVExtendProperty';
}
export interface ChipSM16389SFRGBVExtendPropertyEncoded extends ChipSM16389SFRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipSM16389SFRGBVExtendProperty';
}
