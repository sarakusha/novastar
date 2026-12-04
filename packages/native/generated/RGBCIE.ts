import * as t from 'io-ts';
import { CIEValue } from './CIEValue'; // import
/**
 * Codec for interface {@link RGBCIE}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:74751
 */
export const RGBCIE = t.partial(
  {
    BLed: CIEValue, // #74760
    GLed: CIEValue, // #74773
    RLed: CIEValue, // #74786
    WLed: CIEValue, // #74799
  },
  'RGBCIE',
);
export interface RGBCIE extends t.TypeOf<typeof RGBCIE> {
  BLed?: CIEValue;
  GLed?: CIEValue;
  RLed?: CIEValue;
  WLed?: CIEValue;
}
