import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI5759BCustomExtendProperty,
  ChipMBI5759BCustomExtendPropertyEncoded,
} from './ChipMBI5759BCustomExtendProperty'; // import
import {
  ChipMBI5759BGRGBExtendProperty,
  ChipMBI5759BGRGBExtendPropertyEncoded,
} from './ChipMBI5759BGRGBExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const ChipMBI5759BExtendPropertyBase: t.Type<
  ChipMBI5759BExtendPropertyBase,
  ChipMBI5759BExtendPropertyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      GRGBExtendProperty: ChipMBI5759BGRGBExtendProperty, // #657
      CustomExtendProperty: ChipMBI5759BCustomExtendProperty, // #659
      IsUseNewModule: common.Bool, // #667
      ChipLibVersion: common.UInt8, // #671
      GrayDepth: common.UInt8, // #683
      ScanType: common.Int32, // #695
      subField: common.UInt8, // #707
      SpecialDataLen: common.Int32, // #719
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipMBI5759BExtendPropertyBase',
);
/**
 * Codec for {@link ChipMBI5759BExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipMBI5759B.decompiled.cs:656
 */
export const ChipMBI5759BExtendProperty: t.Type<
  ChipMBI5759BExtendProperty,
  ChipMBI5759BExtendPropertyEncoded,
  unknown
> = t.intersection(
  [
    ChipMBI5759BExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipMBI5759BExtendProperty') }),
  ],
  'ChipMBI5759BExtendProperty',
);
export interface ChipMBI5759BExtendPropertyBase extends ChipBaseExtendPropey {
  GRGBExtendProperty?: ChipMBI5759BGRGBExtendProperty;
  CustomExtendProperty?: ChipMBI5759BCustomExtendProperty;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode: boolean;
  GrayDepth?: number;
  ScanType?: number;
  subField?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5759BExtendPropertyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  GRGBExtendProperty?: ChipMBI5759BGRGBExtendPropertyEncoded;
  CustomExtendProperty?: ChipMBI5759BCustomExtendPropertyEncoded;
  IsUseNewModule?: boolean;
  ChipLibVersion?: number;
  IsAdvancedMode: boolean;
  GrayDepth?: number;
  ScanType?: number;
  subField?: number;
  SpecialDataLen?: number;
  SpecialRegisterAddr?: number;
}
export interface ChipMBI5759BExtendProperty extends ChipMBI5759BExtendPropertyBase {
  '@_xsi:type'?: 'ChipMBI5759BExtendProperty';
}
export interface ChipMBI5759BExtendPropertyEncoded extends ChipMBI5759BExtendPropertyBaseEncoded {
  '@_xsi:type'?: 'ChipMBI5759BExtendProperty';
}
