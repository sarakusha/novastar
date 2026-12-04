import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
import { ChipSM16380ExtendProperty } from './ChipSM16380ExtendProperty'; // import
export const ChipSM16380RGBVExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      IsAdvancedMode: common.Bool_true,
    }),
    t.partial({
      RedExtendProperty: ChipSM16380ExtendProperty, // #1180
      GreenExtendProperty: ChipSM16380ExtendProperty, // #1182
      BlueExtendProperty: ChipSM16380ExtendProperty, // #1184
      VRedExtendProperty: ChipSM16380ExtendProperty, // #1186
      IsUseNewModule: common.Bool, // #1196
      ScanCount: common.UInt8, // #1208
      MutiRate: common.UInt8, // #1222
      FailureEliminationEn: common.Bool, // #1236
      CurrentGainGrade: common.UInt8, // #1250
      FirstDataLen: common.Int32, // #1281
      FirstStartIndex: common.Int32, // #1283
      FirstRegisterAddr: common.Int32, // #1285
      SecondDataLen: common.Int32, // #1287
      SecondStartIndex: common.Int32, // #1289
      SecondRegisterAddr: common.Int32, // #1291
      SpecialDataLen: common.Int32, // #1293
      SpecialRegisterAddr: common.UInt32,
    }),
  ],
  'ChipSM16380RGBVExtendPropertyBase',
);
/**
 * Codec for {@link ChipSM16380RGBVExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.ChipSM16380.decompiled.cs:1173
 */
export const ChipSM16380RGBVExtendProperty = t.intersection(
  [
    ChipSM16380RGBVExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipSM16380RGBVExtendProperty') }),
  ],
  'ChipSM16380RGBVExtendProperty',
);
export interface ChipSM16380RGBVExtendProperty extends t.TypeOf<
  typeof ChipSM16380RGBVExtendProperty
> {
  RedExtendProperty?: ChipSM16380ExtendProperty;
  GreenExtendProperty?: ChipSM16380ExtendProperty;
  BlueExtendProperty?: ChipSM16380ExtendProperty;
  VRedExtendProperty?: ChipSM16380ExtendProperty;
}
