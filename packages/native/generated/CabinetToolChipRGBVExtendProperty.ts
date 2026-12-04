import * as t from 'io-ts';
import * as common from '../lib/common';
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const CabinetToolChipRGBVExtendPropertyBase: t.Type<
  CabinetToolChipRGBVExtendPropertyBase,
  CabinetToolChipRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      SpecialDataLen: common.withDefault(common.Int32, 768),
    }),
    t.partial({
      IsUseNewModule: common.Bool, // #275
      ChipLibVersion: common.UInt8, // #277
      PointDetectParameter, // #348
      SpcialData: common.Base64, // #352
      SpecialRegisterAddr: common.UInt32, // #354
      FirstDataLen: common.Int32, // #356
      FirstStartIndex: common.Int32, // #358
      FirstRegisterAddr: common.Int32, // #360
      SecondDataLen: common.Int32, // #362
      SecondStartIndex: common.Int32, // #364
      SecondRegisterAddr: common.Int32, // #366
      ThirdDataLen: common.Int32, // #368
      ThirdDataStartIndex: common.Int32, // #370
      ThirdRegisterAddr: common.Int32, // #372
      FourthDataLen: common.Int32, // #374
      FourthStartIndex: common.Int32, // #376
      FourthRegisterAddr: common.Int32, // #378
      FifthDataLen: common.Int32, // #380
      FifthStartIndex: common.Int32, // #382
      FifthRegisterAddr: common.Int32, // #384
      SixthDataLen: common.Int32, // #386
      SixthStartIndex: common.Int32, // #388
      SixthRegisterAddr: common.Int32, // #390
      DataFirst: common.Base64, // #392
      DataSecond: common.Base64, // #394
      DataThird: common.Base64, // #396
      DataFourth: common.Base64, // #398
      DataFifth: common.Base64, // #400
      DataSixth: common.Base64,
    }),
  ],
  'CabinetToolChipRGBVExtendPropertyBase',
);
/**
 * Codec for {@link CabinetToolChipRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.CabinetToolChip.decompiled.cs:263
 */
export const CabinetToolChipRGBVExtendProperty: t.Type<
  CabinetToolChipRGBVExtendProperty,
  CabinetToolChipRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    CabinetToolChipRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('CabinetToolChipRGBVExtendProperty') }),
  ],
  'CabinetToolChipRGBVExtendProperty',
);
export interface CabinetToolChipRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  PointDetectParameter?: PointDetectParameter;
  SpcialData?: Uint8Array;
  SpecialDataLen: number;
  SpecialRegisterAddr?: number;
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
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  DataFirst?: Uint8Array;
  DataSecond?: Uint8Array;
  DataThird?: Uint8Array;
  DataFourth?: Uint8Array;
  DataFifth?: Uint8Array;
  DataSixth?: Uint8Array;
}
export interface CabinetToolChipRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
  SpcialData?: string;
  SpecialDataLen: number;
  SpecialRegisterAddr?: number;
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
  FifthDataLen?: number;
  FifthStartIndex?: number;
  FifthRegisterAddr?: number;
  SixthDataLen?: number;
  SixthStartIndex?: number;
  SixthRegisterAddr?: number;
  DataFirst?: string;
  DataSecond?: string;
  DataThird?: string;
  DataFourth?: string;
  DataFifth?: string;
  DataSixth?: string;
}
export interface CabinetToolChipRGBVExtendProperty extends CabinetToolChipRGBVExtendPropertyBase {
  '@_xsi:type'?: 'CabinetToolChipRGBVExtendProperty';
}
export interface CabinetToolChipRGBVExtendPropertyEncoded extends CabinetToolChipRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'CabinetToolChipRGBVExtendProperty';
}
