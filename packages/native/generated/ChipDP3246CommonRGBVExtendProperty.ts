import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipDP3246CommonExtendProperty,
  ChipDP3246CommonExtendPropertyEncoded,
} from './ChipDP3246CommonExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipDP3246CommonRGBVExtendPropertyBase: t.Type<
  ChipDP3246CommonRGBVExtendPropertyBase,
  ChipDP3246CommonRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.partial({
      RedProperty: ChipDP3246CommonExtendProperty, // #4344
      GreenProperty: ChipDP3246CommonExtendProperty, // #4346
      BlueProperty: ChipDP3246CommonExtendProperty, // #4348
      VRedProperty: ChipDP3246CommonExtendProperty, // #4350
      ClkDataTransMode: common.UInt8, // #4354
      BlackScreenEnergySaving: common.Bool, // #4368
      EnableToRemoveBadPoints: common.Bool, // #4382
      IsAdvancedMode: common.Bool, // #4396
      IsUseNewModule: common.Bool, // #4408
      ChipLibVersion: common.UInt8, // #4410
      FirstDataLen: common.Int32, // #4412
      FirstStartIndex: common.Int32, // #4414
      FirstRegisterAddr: common.Int32, // #4416
      SecondDataLen: common.Int32, // #4418
      SecondStartIndex: common.Int32, // #4420
      SecondRegisterAddr: common.Int32, // #4422
      ThirdDataLen: common.Int32, // #4424
      ThirdDataStartIndex: common.Int32, // #4426
      ThirdRegisterAddr: common.Int32, // #4428
      FourthDataLen: common.Int32, // #4430
      FourthStartIndex: common.Int32, // #4432
      FourthRegisterAddr: common.Int32, // #4434
      ErrRedGain: common.Int32, // #4507
      ErrGreenGain: common.Int32, // #4519
      ErrBlueGain: common.Int32, // #4531
      ErrVRedGain: common.Int32, // #4543
    }),
  ],
  'ChipDP3246CommonRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipDP3246CommonRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipDP3246Common.decompiled.cs:4341
 */
export const ChipDP3246CommonRGBVExtendProperty: t.Type<
  ChipDP3246CommonRGBVExtendProperty,
  ChipDP3246CommonRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipDP3246CommonRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipDP3246CommonRGBVExtendProperty') }),
  ],
  'ChipDP3246CommonRGBVExtendProperty',
);
export interface ChipDP3246CommonRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipDP3246CommonExtendProperty;
  GreenProperty?: ChipDP3246CommonExtendProperty;
  BlueProperty?: ChipDP3246CommonExtendProperty;
  VRedProperty?: ChipDP3246CommonExtendProperty;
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
export interface ChipDP3246CommonRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipDP3246CommonExtendPropertyEncoded;
  GreenProperty?: ChipDP3246CommonExtendPropertyEncoded;
  BlueProperty?: ChipDP3246CommonExtendPropertyEncoded;
  VRedProperty?: ChipDP3246CommonExtendPropertyEncoded;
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
export interface ChipDP3246CommonRGBVExtendProperty extends ChipDP3246CommonRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipDP3246CommonRGBVExtendProperty';
}
export interface ChipDP3246CommonRGBVExtendPropertyEncoded extends ChipDP3246CommonRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipDP3246CommonRGBVExtendProperty';
}
