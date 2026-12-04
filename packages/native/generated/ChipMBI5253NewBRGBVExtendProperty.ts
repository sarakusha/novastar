import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5253NewBExtendProperty,
  ChipMBI5253NewBExtendPropertyEncoded,
} from './ChipMBI5253NewBExtendProperty'; // import
import { PointDetectParameter } from './PointDetectParameter'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5253NewBRGBVExtendPropertyBase: t.Type<
  ChipMBI5253NewBRGBVExtendPropertyBase,
  ChipMBI5253NewBRGBVExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      REG_LENGTH: common.Int32_14,
    }),
    t.partial({
      RedProperty: ChipMBI5253NewBExtendProperty, // #1340
      GreenProperty: ChipMBI5253NewBExtendProperty, // #1342
      BlueProperty: ChipMBI5253NewBExtendProperty, // #1344
      VRedProperty: ChipMBI5253NewBExtendProperty, // #1346
      IsUseNewModule: common.Bool, // #1348
      ChipLibVersion: common.UInt8, // #1350
      FailureLEDElimination: common.Bool, // #1352
      GclkAddedNumer: common.UInt8, // #1366
      EnGCLKMutiRate: common.Bool, // #1380
      SubField: common.UInt8, // #1394
      GrayDepth: common.UInt8, // #1408
      ScanCount: common.UInt8, // #1432
      IsAdvancedMode: common.Bool, // #1449
      IsGammaDllMode: common.Bool, // #1461
      SpecialDataLen: common.Int32, // #1474
      SpecialRegisterAddr: common.UInt32, // #1476
      FirstDataLen: common.Int32, // #1478
      FirstStartIndex: common.Int32, // #1480
      FirstRegisterAddr: common.Int32, // #1482
      ThirdDataLen: common.Int32, // #1484
      PointDetectParameter,
    }),
  ],
  'ChipMBI5253NewBRGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5253NewBRGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5253NewB.decompiled.cs:1333
 */
export const ChipMBI5253NewBRGBVExtendProperty: t.Type<
  ChipMBI5253NewBRGBVExtendProperty,
  ChipMBI5253NewBRGBVExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5253NewBRGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5253NewBRGBVExtendProperty') }),
  ],
  'ChipMBI5253NewBRGBVExtendProperty',
);
export interface ChipMBI5253NewBRGBVExtendPropertyBase extends ChipBaseExtendPropey {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5253NewBExtendProperty;
  GreenProperty?: ChipMBI5253NewBExtendProperty;
  BlueProperty?: ChipMBI5253NewBExtendProperty;
  VRedProperty?: ChipMBI5253NewBExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
  PointDetectParameter?: PointDetectParameter;
}
export interface ChipMBI5253NewBRGBVExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  REG_LENGTH: number;
  RedProperty?: ChipMBI5253NewBExtendPropertyEncoded;
  GreenProperty?: ChipMBI5253NewBExtendPropertyEncoded;
  BlueProperty?: ChipMBI5253NewBExtendPropertyEncoded;
  VRedProperty?: ChipMBI5253NewBExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  FailureLEDElimination?: boolean;
  GclkAddedNumer?: number;
  EnGCLKMutiRate?: boolean;
  SubField?: number;
  GrayDepth?: number;
  ScanCount?: number;
  IsAdvancedMode?: boolean;
  IsGammaDllMode?: boolean;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
  FirstDataLen?: number;
  FirstStartIndex?: number;
  FirstRegisterAddr?: number;
  ThirdDataLen?: number;
  PointDetectParameter?: t.OutputOf<typeof PointDetectParameter>;
}
export interface ChipMBI5253NewBRGBVExtendProperty extends ChipMBI5253NewBRGBVExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5253NewBRGBVExtendProperty';
}
export interface ChipMBI5253NewBRGBVExtendPropertyEncoded extends ChipMBI5253NewBRGBVExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5253NewBRGBVExtendProperty';
}
