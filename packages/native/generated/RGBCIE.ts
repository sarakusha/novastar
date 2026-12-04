import * as t from 'io-ts';
import { CIEValue } from './CIEValue'; // import
/**
 * Codec for interface {@link RGBCIE}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:72130
 */
export const RGBCIE = t.partial(
  {
    BLed: CIEValue, // #72139
    GLed: CIEValue, // #72152
    RLed: CIEValue, // #72165
    WLed: CIEValue, // #72178
  },
  'RGBCIE',
);
export interface RGBCIE extends t.TypeOf<typeof RGBCIE> {
  BLed?: CIEValue;
  GLed?: CIEValue;
  RLed?: CIEValue;
  WLed?: CIEValue;
}
