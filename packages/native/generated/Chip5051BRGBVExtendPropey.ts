import * as t from 'io-ts';
import * as common from '../lib/common';
import { Chip5051BExtendPropey } from './Chip5051BExtendPropey'; // import
/**
 * Codec for interface {@link Chip5051BRGBVExtendPropey}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:43098
 */
export const Chip5051BRGBVExtendPropey = t.partial(
  {
    RedProperty: Chip5051BExtendPropey, // #43100
    GreenProperty: Chip5051BExtendPropey, // #43102
    BlueProperty: Chip5051BExtendPropey, // #43104
    VRedProperty: Chip5051BExtendPropey, // #43106
    RedRegValueConfigThird: common.UInt16, // #43118
    GreenRegValueConfigThird: common.UInt16, // #43131
    BlueRegValueConfigThird: common.UInt16, // #43144
    VRedRegValueConfigThird: common.UInt16, // #43157
    FailureLEDElimination: common.Bool, // #43170
  },
  'Chip5051BRGBVExtendPropey',
);
export interface Chip5051BRGBVExtendPropey extends t.TypeOf<typeof Chip5051BRGBVExtendPropey> {
  RedProperty?: Chip5051BExtendPropey;
  GreenProperty?: Chip5051BExtendPropey;
  BlueProperty?: Chip5051BExtendPropey;
  VRedProperty?: Chip5051BExtendPropey;
}
