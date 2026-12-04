import * as t from 'io-ts';
import * as common from '../lib/common';
import { AudioControlMode, AudioControlModeEnum } from './AudioControlMode'; // import
import { DviSelectMode, DviSelectModeEnum } from './DviSelectMode'; // import
import { HDEnableMode, HDEnableModeEnum } from './HDEnableMode'; // import
import { SourceSelectLoadMode, SourceSelectLoadModeEnum } from './SourceSelectLoadMode'; // import
import { VedioSelectMode, VedioSelectModeEnum } from './VedioSelectMode'; // import
/**
 * Codec for interface {@link SenderProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:67906
 */
export const SenderProperty = t.intersection(
  [
    t.type({
      FieldRate: common.withDefault(common.Numeric, 60), // #67915
      DviSelect: common.withDefault(DviSelectMode, 'DVI'), // #67917
      AudioControl: common.withDefault(AudioControlMode, 'External'), // #67919
      HDEnable: common.withDefault(HDEnableMode, 'Bit8'), // #67921
      LoadSelect: common.withDefault(SourceSelectLoadMode, 'BackUpLoad'), // #67923
      VedioSelect: common.withDefault(VedioSelectMode, 'Manual'),
    }),
    t.partial({
      CompanyID: common.Int32, // #67911
      ModalID: common.Int32, // #67913
      SN: t.string, // #67925
      IsSerdes: common.Bool, // #67927
      Is3DEnable: common.Bool,
    }),
  ],
  'SenderProperty',
);
export interface SenderProperty extends t.TypeOf<typeof SenderProperty> {
  DviSelect: DviSelectModeEnum;
  AudioControl: AudioControlModeEnum;
  HDEnable: HDEnableModeEnum;
  LoadSelect: SourceSelectLoadModeEnum;
  VedioSelect: VedioSelectModeEnum;
}
