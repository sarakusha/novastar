import * as t from 'io-ts';
import * as common from '../lib/common';
import { AudioControlMode, AudioControlModeEnum } from './AudioControlMode'; // import
import { DviSelectMode, DviSelectModeEnum } from './DviSelectMode'; // import
import { HDEnableMode, HDEnableModeEnum } from './HDEnableMode'; // import
import { HDReModeState, HDReModeStateEnum } from './HDReModeState'; // import
import { SourceSelectLoadMode, SourceSelectLoadModeEnum } from './SourceSelectLoadMode'; // import
import { VedioSelectMode, VedioSelectModeEnum } from './VedioSelectMode'; // import
/**
 * Codec for interface {@link SenderProperty}
 * @category Codecs
 * @see Automatically generated from ../decompiled/Nova.LCT.GigabitSystem.DataClass.decompiled.cs:70311
 */
export const SenderProperty = t.intersection(
  [
    t.type({
      FieldRate: common.withDefault(common.Numeric, 60), // #70318
      DviSelect: common.withDefault(DviSelectMode, 'DVI'), // #70320
      AudioControl: common.withDefault(AudioControlMode, 'External'), // #70322
      HDEnable: common.withDefault(HDEnableMode, 'Bit8'), // #70324
      LoadSelect: common.withDefault(SourceSelectLoadMode, 'BackUpLoad'), // #70326
      VedioSelect: common.withDefault(VedioSelectMode, 'Manual'),
    }),
    t.partial({
      CompanyID: common.Int32, // #70314
      ModalID: common.Int32, // #70316
      SN: t.string, // #70328
      IsSerdes: common.Bool, // #70330
      Is3DEnable: common.Bool, // #70332
      HDRMode: HDReModeState,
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
  HDRMode?: HDReModeStateEnum;
}
