import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CabinetInfomation}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:38397
 */
export const CabinetInfomation = t.partial(
  {
    Weight: common.Numeric, // #38400
    Power: common.Numeric, // #38402
    Voltage: common.Numeric, // #38404
    Width: common.Numeric, // #38406
    Height: common.Numeric, // #38408
    PixelWidth: common.Int32, // #38410
    PixelHeight: common.Int32, // #38412
  },
  'CabinetInfomation',
);
export interface CabinetInfomation extends t.TypeOf<typeof CabinetInfomation> {}
