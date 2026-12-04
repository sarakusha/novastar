import * as t from 'io-ts';
import * as common from '../lib/common';
import {
  ChipMBI525ExtendProperty,
  ChipMBI525ExtendPropertyEncoded,
} from './ChipMBI525ExtendProperty'; // import
import { ChipBaseExtendPropey, ChipBaseExtendPropeyEncoded } from './ChipBaseExtendPropey';
export const Chip5125RGBVExtendPropeyBase: t.Type<
  Chip5125RGBVExtendPropeyBase,
  Chip5125RGBVExtendPropeyBaseEncoded,
  unknown
> = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      OEPlusWidth: common.Int32_1, // #57791
      HardwareResetOne: common.Bool_true,
    }),
    t.partial({
      RedProperty: ChipMBI525ExtendProperty, // #57760
      GreenProperty: ChipMBI525ExtendProperty, // #57762
      BlueProperty: ChipMBI525ExtendProperty, // #57764
      VRedProperty: ChipMBI525ExtendProperty, // #57766
      IsAdvancedMode: common.Bool, // #57804
      HardwareResetTwo: common.Int32, // #57817
      SoftwareReset: common.Int32,
    }),
  ],
  'Chip5125RGBVExtendPropeyBase',
);
/**
 * Codec for {@link Chip5125RGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:57759
 */
export const Chip5125RGBVExtendPropey: t.Type<
  Chip5125RGBVExtendPropey,
  Chip5125RGBVExtendPropeyEncoded,
  unknown
> = t.intersection(
  [
    Chip5125RGBVExtendPropeyBase,
    t.partial({ '@_xsi:type': t.literal('Chip5125RGBVExtendPropey') }),
  ],
  'Chip5125RGBVExtendPropey',
);
export interface Chip5125RGBVExtendPropeyBase extends ChipBaseExtendPropey {
  RedProperty?: ChipMBI525ExtendProperty;
  GreenProperty?: ChipMBI525ExtendProperty;
  BlueProperty?: ChipMBI525ExtendProperty;
  VRedProperty?: ChipMBI525ExtendProperty;
  IsAdvancedMode?: boolean;
  OEPlusWidth: number;
  HardwareResetOne: boolean;
  HardwareResetTwo?: number;
  SoftwareReset?: number;
}
export interface Chip5125RGBVExtendPropeyBaseEncoded extends ChipBaseExtendPropeyEncoded {
  RedProperty?: ChipMBI525ExtendPropertyEncoded;
  GreenProperty?: ChipMBI525ExtendPropertyEncoded;
  BlueProperty?: ChipMBI525ExtendPropertyEncoded;
  VRedProperty?: ChipMBI525ExtendPropertyEncoded;
  IsAdvancedMode?: boolean;
  OEPlusWidth: number;
  HardwareResetOne: boolean;
  HardwareResetTwo?: number;
  SoftwareReset?: number;
}
export interface Chip5125RGBVExtendPropey extends Chip5125RGBVExtendPropeyBase {
  '@_xsi:type'?: 'Chip5125RGBVExtendPropey';
}
export interface Chip5125RGBVExtendPropeyEncoded extends Chip5125RGBVExtendPropeyBaseEncoded {
  '@_xsi:type'?: 'Chip5125RGBVExtendPropey';
}
