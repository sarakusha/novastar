import * as t from 'io-ts';
import * as common from '../lib/common';
import { ChipBaseExtendPropey } from './ChipBaseExtendPropey'; // import
export const ChipGW6808ExtendPropertyBase = t.intersection(
  [
    ChipBaseExtendPropey,
    t.type({
      ConfigValue7: common.withDefault(common.Int32, 67), // #61853
      ConfigValue8: common.Int32_3, // #61866
      ConfigValue9: common.Int32_1, // #61970
      ConfigValue17: common.Int32_10, // #61983
      ConfigValue18: common.Int32_13, // #61996
      ConfigValue19: common.withDefault(common.Int32, 18), // #62009
      ConfigValue20: common.Int32_25, // #62022
      ConfigValue21: common.Int32_32, // #62035
      ConfigValue22: common.withDefault(common.Int32, 72), // #62048
      ConfigValue23: common.Int32_137, // #62061
      ConfigValue24: common.Int32_137, // #62074
      ConfigValue25: common.Int32_137, // #62087
      ConfigValue26: common.Int32_137, // #62100
      ConfigValue27: common.Int32_137, // #62113
      ConfigValue28: common.Int32_137, // #62126
      ConfigValue29: common.Int32_140, // #62139
      ConfigValue30: common.Int32_140, // #62152
      ConfigValue31: common.Int32_140, // #62165
      ConfigValue32: common.withDefault(common.Int32, 156), // #62178
      RedResistanceValue: common.withDefault(common.Int32, 2200), // #62191
      GreenResistanceValue: common.Int32_3300, // #62204
      BlueResistanceValue: common.Int32_3300,
    }),
    t.partial({
      IsAdvancedMode: common.Bool, // #61751
      ConfigArray: common.Base64, // #61763
      ConfigValue1: common.Int32, // #61775
      ConfigValue2: common.Int32, // #61788
      ConfigValue3: common.Int32, // #61801
      ConfigValue4: common.Int32, // #61814
      ConfigValue5: common.Int32, // #61827
      ConfigValue6: common.Int32, // #61879
      ConfigValue10: common.Int32, // #61892
      ConfigValue11: common.Int32, // #61905
      ConfigValue12: common.Int32, // #61918
      ConfigValue13: common.Int32, // #61931
      ConfigValue14: common.Int32, // #61944
      ConfigValue15: common.Int32, // #61957
      ConfigValue16: common.Int32,
    }),
  ],
  'ChipGW6808ExtendPropertyBase',
);
/**
 * Codec for {@link ChipGW6808ExtendProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:61674
 */
export const ChipGW6808ExtendProperty = t.intersection(
  [
    ChipGW6808ExtendPropertyBase,
    t.partial({ '@_xsi:type': t.literal('ChipGW6808ExtendProperty') }),
  ],
  'ChipGW6808ExtendProperty',
);
export interface ChipGW6808ExtendProperty extends t.TypeOf<typeof ChipGW6808ExtendProperty> {}
