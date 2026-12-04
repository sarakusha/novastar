import * as t from 'io-ts';
import * as common from '../lib/common';
/**
 * Codec for interface {@link CabinetInfomation}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:40633
 */
export const CabinetInfomation = t.partial(
  {
    Weight: common.Numeric, // #40634
    Power: common.Numeric, // #40636
    Voltage: common.Numeric, // #40638
    Width: common.Numeric, // #40640
    Height: common.Numeric, // #40642
    PixelWidth: common.Int32, // #40644
    PixelHeight: common.Int32, // #40646
  },
  'CabinetInfomation',
);
export interface CabinetInfomation extends t.TypeOf<typeof CabinetInfomation> {}
