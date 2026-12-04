// cspell:words FTSC TAISHAN
/**
 * Nova.LCT.GigabitSystem.DataClass, Nova.LCT.GigabitSystem.Common::CustomTransform
 */

import { ChipTypeEnum } from '@novastar/native/ChipType';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';
import { ScreenDriveTypeEnum } from '@novastar/native/ScreenDriveType';

export const GetSmartMode = (
  isSmartMode: boolean,
  screenDriverType: ScreenDriveTypeEnum,
  chipType: ChipTypeEnum,
): number => {
  if (!isSmartMode) return 0;
  if (chipType === ChipTypeEnum.Chip_MBI5359 || chipType === ChipTypeEnum.Chip_MBI5353) return 1;
  if (
    screenDriverType === ScreenDriveTypeEnum.Concurrent &&
    (chipType === ChipTypeEnum.Chip_MBI5042 ||
      chipType === ChipTypeEnum.Chip_SM16136 ||
      chipType === ChipTypeEnum.Chip_MBI5030 ||
      chipType === ChipTypeEnum.Chip_RFT3630 ||
      chipType === ChipTypeEnum.Chip_MY9262 ||
      chipType === ChipTypeEnum.Chip_MY9263 ||
      chipType === ChipTypeEnum.Chip_MBI5040 ||
      chipType === ChipTypeEnum.Chip_IT1505 ||
      chipType === ChipTypeEnum.Chip_MBI5042B ||
      chipType === ChipTypeEnum.Chip_MBI5043 ||
      chipType === ChipTypeEnum.Chip_MBI5041B ||
      chipType === ChipTypeEnum.Chip_MBIA043 ||
      chipType === ChipTypeEnum.Chip_MBI5041Q ||
      chipType === ChipTypeEnum.Chip_SUM2028 ||
      chipType === ChipTypeEnum.Chip_MBI5045 ||
      chipType === ChipTypeEnum.Chip_GW6205 ||
      chipType === ChipTypeEnum.Chip_UCS1912 ||
      chipType === ChipTypeEnum.Chip_LD1512 ||
      chipType === ChipTypeEnum.Chip_MBI6030 ||
      chipType === ChipTypeEnum.Chip_MBI6023 ||
      chipType === ChipTypeEnum.Chip_MY9231 ||
      chipType === ChipTypeEnum.Chip_MY9221)
  )
    return 3;
  return 2;
};

const storesComplexFlag = new Set([
  NSCardTypeEnum.NovaProHD,
  NSCardTypeEnum.NovaProHD_II,
  NSCardTypeEnum.V800,
  NSCardTypeEnum.V700,
  NSCardTypeEnum.V900,
  NSCardTypeEnum.VX400S,
  NSCardTypeEnum.VX2,
  NSCardTypeEnum.VX4,
  NSCardTypeEnum.VX4S,
  NSCardTypeEnum.VX4S_N,
  NSCardTypeEnum.VX5,
  NSCardTypeEnum.K4,
  NSCardTypeEnum.K4S,
  NSCardTypeEnum.K4S_N,
  NSCardTypeEnum.K4A,
  NSCardTypeEnum.VD43,
  NSCardTypeEnum.VP200,
  NSCardTypeEnum.VS1,
  NSCardTypeEnum.VS2,
  NSCardTypeEnum.TVctrl_230R,
  NSCardTypeEnum.VX4U,
  NSCardTypeEnum.K4U,
  NSCardTypeEnum.VX2U,
  NSCardTypeEnum.K2U,
  NSCardTypeEnum.VX2S,
  NSCardTypeEnum.VS3,
  NSCardTypeEnum.MCTRL4K,
  NSCardTypeEnum.MCTRLR5,
  NSCardTypeEnum.VX6,
  NSCardTypeEnum.VX6S,
  NSCardTypeEnum.VX5S,
  NSCardTypeEnum.MCTRL1600,
  NSCardTypeEnum.FTSC4000_E,
  NSCardTypeEnum.LP10SD1600,
  NSCardTypeEnum.SD2000E,
  NSCardTypeEnum.HDMICard,
  NSCardTypeEnum.MP8_JF,
  NSCardTypeEnum.MCTRL600_A,
  NSCardTypeEnum.MCTRL660_Pro,
  NSCardTypeEnum.E510,
  NSCardTypeEnum.MCTRL660_ROE,
  NSCardTypeEnum.K16,
  NSCardTypeEnum.H_4xFiber,
  NSCardTypeEnum.H_8xFiber,
  NSCardTypeEnum.AL_4xFiber,
  NSCardTypeEnum.TAISHAN_8xFiber,
  NSCardTypeEnum.TAISHAN_4xFiber,
  NSCardTypeEnum.P_4xFiber,
  NSCardTypeEnum.Prime_4K,
  NSCardTypeEnum.V1260,
  NSCardTypeEnum.V2460,
  NSCardTypeEnum.VC24,
  NSCardTypeEnum.K8,
  NSCardTypeEnum.K20,
  NSCardTypeEnum.K40,
  NSCardTypeEnum.V6,
  NSCardTypeEnum.V8,
  NSCardTypeEnum.V10,
  NSCardTypeEnum.V12,
  NSCardTypeEnum.V16,
  NSCardTypeEnum.V20,
  NSCardTypeEnum.VC16Pro,
  NSCardTypeEnum.V24,
  NSCardTypeEnum.VC24Pro,
  NSCardTypeEnum.V32,
  NSCardTypeEnum.V40,
  NSCardTypeEnum.VC6Pro,
  NSCardTypeEnum.VC10Pro,
  NSCardTypeEnum.VX400Pro,
  NSCardTypeEnum.VX600Pro,
  NSCardTypeEnum.CMS390,
  NSCardTypeEnum.VX1000Pro,
  NSCardTypeEnum.CMS650,
  NSCardTypeEnum.VX1000Plus,
  NSCardTypeEnum.VX2000Pro,
  NSCardTypeEnum.HC20Pro,
  NSCardTypeEnum.V1260n,
  NSCardTypeEnum.VC16,
  NSCardTypeEnum.VX400SN,
  NSCardTypeEnum.CMS260,
  NSCardTypeEnum.VC4S,
  NSCardTypeEnum.VX16s,
  NSCardTypeEnum.K6s,
  NSCardTypeEnum.V1060,
  NSCardTypeEnum.UTA3000,
  NSCardTypeEnum.ProUHD_Jr,
  NSCardTypeEnum.ProUHD,
  NSCardTypeEnum.V760,
  NSCardTypeEnum.CMS130,
  NSCardTypeEnum.VX200s_N,
  NSCardTypeEnum.VC2,
  NSCardTypeEnum.VX1,
  NSCardTypeEnum.VS0,
  NSCardTypeEnum.KT3,
  NSCardTypeEnum.PJ1,
  NSCardTypeEnum.MCTRL4K_ViewPro,
  NSCardTypeEnum.VD28,
  NSCardTypeEnum.E8000_2,
  NSCardTypeEnum.E8000_3,
  NSCardTypeEnum.V960,
  NSCardTypeEnum.V980,
  NSCardTypeEnum.VC4,
  NSCardTypeEnum.SX100,
  NSCardTypeEnum.KT8,
  NSCardTypeEnum.Mee200,
  NSCardTypeEnum.Mee400,
  NSCardTypeEnum.Mee400C,
  NSCardTypeEnum.Mee400HPro,
  NSCardTypeEnum.KT16E,
  NSCardTypeEnum.KT8E,
  NSCardTypeEnum.KT16C,
  NSCardTypeEnum.KT16E_CE,
  NSCardTypeEnum.H9,
  NSCardTypeEnum.H9_Planar,
  NSCardTypeEnum.H_20,
  NSCardTypeEnum.H_20_Planar,
  NSCardTypeEnum.V1160,
  NSCardTypeEnum.VC10,
  NSCardTypeEnum.VX1000,
  NSCardTypeEnum.VX600,
  NSCardTypeEnum.VX400,
  NSCardTypeEnum.DSP400,
  NSCardTypeEnum.DSP600,
  NSCardTypeEnum.V1060n,
  NSCardTypeEnum.VC6,
  NSCardTypeEnum.MSD700_1,
  NSCardTypeEnum.MTX4000,
  NSCardTypeEnum.TVSend_4K,
  NSCardTypeEnum.DS_D43V32,
  NSCardTypeEnum.MGT1000,
  NSCardTypeEnum.TwoInOne,
  NSCardTypeEnum.MGT400,
  NSCardTypeEnum.MGT600,
  NSCardTypeEnum.MGT1600,
  NSCardTypeEnum.SGS1000,
  NSCardTypeEnum.SGS400,
  NSCardTypeEnum.SGS600,
  NSCardTypeEnum.SGS1600,
  NSCardTypeEnum.MGT2000,
  NSCardTypeEnum.SGS3400_10,
  NSCardTypeEnum.PD3_S10,
  NSCardTypeEnum.SGS3400_20,
  NSCardTypeEnum.PD3_S20,
  NSCardTypeEnum.SGS2000,
  NSCardTypeEnum.KT16_ZM,
  NSCardTypeEnum.MCTRL2000,
  NSCardTypeEnum.MCTRL700Pro,
  NSCardTypeEnum.KT20L,
]);

/** Whether NovaLCT stores the complex-layout flag for this model. @see Nova.LCT.GigabitSystem.DataClass.dll — CustomTransform.IsSaveScreenCfgToHW */
export const IsSaveScreenCfgToHW = (cardType: NSCardTypeEnum): boolean =>
  storesComplexFlag.has(cardType);

const systemControllers = new Set([
  NSCardTypeEnum.Controller,
  NSCardTypeEnum.HDMICard,
  NSCardTypeEnum.MP8_JF,
  NSCardTypeEnum.E500,
  NSCardTypeEnum.Thundervier_S1,
  NSCardTypeEnum.KT3,
  NSCardTypeEnum.HDMICard6P,
  NSCardTypeEnum.MSD700_1,
  NSCardTypeEnum.MCTRL600_A,
  NSCardTypeEnum.Sender,
  NSCardTypeEnum.TVCard,
  NSCardTypeEnum.VirtualSender,
  NSCardTypeEnum.NovaProHD,
  NSCardTypeEnum.NovaProHD_II,
  NSCardTypeEnum.K4A,
  NSCardTypeEnum.V800,
  NSCardTypeEnum.V700,
  NSCardTypeEnum.V900,
  NSCardTypeEnum.VX2,
  NSCardTypeEnum.VX4,
  NSCardTypeEnum.VX4S,
  NSCardTypeEnum.VX4S_N,
  NSCardTypeEnum.VX5,
  NSCardTypeEnum.Nova3DHD,
  NSCardTypeEnum.VP200,
  NSCardTypeEnum.MCTRL4K,
  NSCardTypeEnum.MCTRLR5,
  NSCardTypeEnum.VX6,
  NSCardTypeEnum.VX5S,
  NSCardTypeEnum.VX6S,
  NSCardTypeEnum.MCTRL1600,
  NSCardTypeEnum.FTSC4000_E,
  NSCardTypeEnum.LP10SD1600,
  NSCardTypeEnum.SD2000E,
  NSCardTypeEnum.K4,
  NSCardTypeEnum.K4S,
  NSCardTypeEnum.K4S_N,
  NSCardTypeEnum.VD43,
  NSCardTypeEnum.VS1,
  NSCardTypeEnum.VS2,
  NSCardTypeEnum.VS0,
  NSCardTypeEnum.V760,
  NSCardTypeEnum.CMS130,
  NSCardTypeEnum.VX200s_N,
  NSCardTypeEnum.VC2,
  NSCardTypeEnum.VS3,
  NSCardTypeEnum.VS4,
  NSCardTypeEnum.TVctrl_230R,
  NSCardTypeEnum.D_DV18,
  NSCardTypeEnum.VP200U,
  NSCardTypeEnum.VX4U,
  NSCardTypeEnum.K4U,
  NSCardTypeEnum.K2U,
  NSCardTypeEnum.VX2U,
  NSCardTypeEnum.VX2S,
  NSCardTypeEnum.D_HM14_4K,
  NSCardTypeEnum.JZ_AX100,
  NSCardTypeEnum.T3,
  NSCardTypeEnum.T3H,
  NSCardTypeEnum.JT100,
  NSCardTypeEnum.T1,
  NSCardTypeEnum.T2,
  NSCardTypeEnum.T8,
  NSCardTypeEnum.T8H,
  NSCardTypeEnum.T6,
  NSCardTypeEnum.T6H,
  NSCardTypeEnum.T1_4G,
  NSCardTypeEnum.T10_O,
  NSCardTypeEnum.T10,
  NSCardTypeEnum.T10N,
  NSCardTypeEnum.T10Plus_GL,
  NSCardTypeEnum.LYD_NTB10,
  NSCardTypeEnum.DS_D40T01,
  NSCardTypeEnum.DS_D43T01,
  NSCardTypeEnum.T2_4G,
  NSCardTypeEnum.DS_D43T01_N,
  NSCardTypeEnum.DS_D40T01_N,
  NSCardTypeEnum.MCTRL660_Pro,
  NSCardTypeEnum.E510,
  NSCardTypeEnum.MCTRL660_ROE,
  NSCardTypeEnum.K6s,
  NSCardTypeEnum.V1060,
  NSCardTypeEnum.UTA3000,
  NSCardTypeEnum.H_4xFiber,
  NSCardTypeEnum.H_8xFiber,
  NSCardTypeEnum.AL_4xFiber,
  NSCardTypeEnum.TAISHAN_8xFiber,
  NSCardTypeEnum.TAISHAN_4xFiber,
  NSCardTypeEnum.P_4xFiber,
  NSCardTypeEnum.K16,
  NSCardTypeEnum.H9,
  NSCardTypeEnum.H9_Planar,
  NSCardTypeEnum.H_20,
  NSCardTypeEnum.H_20_Planar,
  NSCardTypeEnum.Prime_4K,
  NSCardTypeEnum.V1260,
  NSCardTypeEnum.V2460,
  NSCardTypeEnum.VC24,
  NSCardTypeEnum.K8,
  NSCardTypeEnum.K20,
  NSCardTypeEnum.K40,
  NSCardTypeEnum.V6,
  NSCardTypeEnum.V8,
  NSCardTypeEnum.V10,
  NSCardTypeEnum.V12,
  NSCardTypeEnum.V16,
  NSCardTypeEnum.V20,
  NSCardTypeEnum.VC16Pro,
  NSCardTypeEnum.V24,
  NSCardTypeEnum.VC24Pro,
  NSCardTypeEnum.V32,
  NSCardTypeEnum.V40,
  NSCardTypeEnum.VC6Pro,
  NSCardTypeEnum.VC10Pro,
  NSCardTypeEnum.VX400Pro,
  NSCardTypeEnum.VX600Pro,
  NSCardTypeEnum.CMS390,
  NSCardTypeEnum.VX1000Pro,
  NSCardTypeEnum.CMS650,
  NSCardTypeEnum.VX1000Plus,
  NSCardTypeEnum.VX2000Pro,
  NSCardTypeEnum.HC20Pro,
  NSCardTypeEnum.V1260n,
  NSCardTypeEnum.VC16,
  NSCardTypeEnum.VX400SN,
  NSCardTypeEnum.CMS260,
  NSCardTypeEnum.VC4S,
  NSCardTypeEnum.VX16s,
  NSCardTypeEnum.PJ1,
  NSCardTypeEnum.ProUHD_Jr,
  NSCardTypeEnum.ProUHD,
  NSCardTypeEnum.MCTRL4K_ViewPro,
  NSCardTypeEnum.C3,
  NSCardTypeEnum.T4,
  NSCardTypeEnum.T4H,
  NSCardTypeEnum.T4A,
  NSCardTypeEnum.TCC70,
  NSCardTypeEnum.TCC160,
  NSCardTypeEnum.TCC80,
  NSCardTypeEnum.N4H,
  NSCardTypeEnum.TN65,
  NSCardTypeEnum.T16Pro,
  NSCardTypeEnum.T10Plus,
  NSCardTypeEnum.JT50Plus,
  NSCardTypeEnum.T20_O,
  NSCardTypeEnum.T20,
  NSCardTypeEnum.T20N,
  NSCardTypeEnum.LYD_NTB20,
  NSCardTypeEnum.JT20,
  NSCardTypeEnum.LCC70,
  NSCardTypeEnum.TCC60_YJ,
  NSCardTypeEnum.VD28,
  NSCardTypeEnum.Unknown,
  NSCardTypeEnum.TCC50,
  NSCardTypeEnum.ATM,
  NSCardTypeEnum.E8000_2,
  NSCardTypeEnum.E8000_3,
  NSCardTypeEnum.V960,
  NSCardTypeEnum.V980,
  NSCardTypeEnum.VC4,
  NSCardTypeEnum.JT50,
  NSCardTypeEnum.SX100,
  NSCardTypeEnum.KT8,
  NSCardTypeEnum.TVSend_4K,
  NSCardTypeEnum.VX1,
  NSCardTypeEnum.Mee200,
  NSCardTypeEnum.Mee400,
  NSCardTypeEnum.Mee400C,
  NSCardTypeEnum.Mee400HPro,
  NSCardTypeEnum.KT16E,
  NSCardTypeEnum.KT8E,
  NSCardTypeEnum.KT16C,
  NSCardTypeEnum.KT16E_CE,
  NSCardTypeEnum.T30,
  NSCardTypeEnum.T30_J,
  NSCardTypeEnum.T80,
  NSCardTypeEnum.V1160,
  NSCardTypeEnum.VC10,
  NSCardTypeEnum.VX1000,
  NSCardTypeEnum.VX600,
  NSCardTypeEnum.VX400,
  NSCardTypeEnum.DSP400,
  NSCardTypeEnum.DSP600,
  NSCardTypeEnum.V1060n,
  NSCardTypeEnum.VC6,
  NSCardTypeEnum.VX400S,
  NSCardTypeEnum.T40,
  NSCardTypeEnum.TB40N,
  NSCardTypeEnum.TB40Plus,
  NSCardTypeEnum.DS_D40T02_N,
  NSCardTypeEnum.DS_D43T02_N,
  NSCardTypeEnum.T50,
  NSCardTypeEnum.AD20,
  NSCardTypeEnum.T50_J,
  NSCardTypeEnum.T60,
  NSCardTypeEnum.T60_J,
  NSCardTypeEnum.AD30,
  NSCardTypeEnum.DS_D40T04_N,
  NSCardTypeEnum.DS_D43T04_N,
  NSCardTypeEnum.MTX4000,
  NSCardTypeEnum.JT200,
  NSCardTypeEnum.DS_D40A03,
  NSCardTypeEnum.DS_D43V32,
  NSCardTypeEnum.Mee210,
  NSCardTypeEnum.Mee310,
  NSCardTypeEnum.Mee350,
  NSCardTypeEnum.TU20,
  NSCardTypeEnum.TU30,
  NSCardTypeEnum.TU30Pro,
  NSCardTypeEnum.TU40,
  NSCardTypeEnum.TU40Pro,
  NSCardTypeEnum.TU4K,
  NSCardTypeEnum.TU4KPro,
  NSCardTypeEnum.SMP20Pro,
  NSCardTypeEnum.TU20Pro,
  NSCardTypeEnum.TU15Pro,
  NSCardTypeEnum.TU15,
  NSCardTypeEnum.TV4,
  NSCardTypeEnum.SMP4Pro,
  NSCardTypeEnum.SMP6Pro,
  NSCardTypeEnum.AMPS200N,
  NSCardTypeEnum.MGT1000,
  NSCardTypeEnum.TwoInOne,
  NSCardTypeEnum.MGT400,
  NSCardTypeEnum.MGT600,
  NSCardTypeEnum.MGT1600,
  NSCardTypeEnum.SGS1000,
  NSCardTypeEnum.SGS400,
  NSCardTypeEnum.SGS600,
  NSCardTypeEnum.SGS1600,
  NSCardTypeEnum.MGT2000,
  NSCardTypeEnum.SGS3400_10,
  NSCardTypeEnum.PD3_S10,
  NSCardTypeEnum.SGS3400_20,
  NSCardTypeEnum.PD3_S20,
  NSCardTypeEnum.SGS2000,
  NSCardTypeEnum.KT16_ZM,
  NSCardTypeEnum.ASD200,
  NSCardTypeEnum.ArtMorph_PLAY,
  NSCardTypeEnum.MCTRL2000,
  NSCardTypeEnum.MCTRL700Pro,
  NSCardTypeEnum.KT20L,
]);

/** Whether the sender is eligible for discovery of screen configuration in NovaLCT. @see Nova.LCT.GigabitSystem.DataClass.dll — CustomTransform.IsSystemController */
export const IsSystemController = (cardType: NSCardTypeEnum): boolean =>
  systemControllers.has(cardType);

export type PortCount = 1 | 2 | 4 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32 | 40;

/**
 * Ethernet port count from Nova.LCT.GigabitSystem.DataClass.dll, CustomTransform.GetPortNumber.
 * The AL fiber sender exposes four outputs in 10 gigabit mode and forty in its default mode.
 */
export const GetPortNumber = (cardType: NSCardTypeEnum, tenGigabitPorts = false): PortCount => {
  switch (cardType) {
    case NSCardTypeEnum.KT20L:
    case NSCardTypeEnum.SX100:
    case NSCardTypeEnum.MCTRL4K_ViewPro:
    case NSCardTypeEnum.T1:
    case NSCardTypeEnum.T2:
    case NSCardTypeEnum.T1_4G:
    case NSCardTypeEnum.T2_4G:
    case NSCardTypeEnum.TCC50:
    case NSCardTypeEnum.TCC60_YJ:
    case NSCardTypeEnum.JT50:
    case NSCardTypeEnum.TCC70:
    case NSCardTypeEnum.LCC70:
    case NSCardTypeEnum.JT20:
    case NSCardTypeEnum.DS_D40T01:
    case NSCardTypeEnum.DS_D43T01:
    case NSCardTypeEnum.T10_O:
    case NSCardTypeEnum.DS_D40T01_N:
    case NSCardTypeEnum.DS_D43T01_N:
    case NSCardTypeEnum.TCC160:
    case NSCardTypeEnum.T10Plus:
    case NSCardTypeEnum.T20_O:
    case NSCardTypeEnum.T16Pro:
    case NSCardTypeEnum.JT50Plus:
    case NSCardTypeEnum.T10:
    case NSCardTypeEnum.T20:
    case NSCardTypeEnum.LYD_NTB10:
    case NSCardTypeEnum.LYD_NTB20:
    case NSCardTypeEnum.TN65:
    case NSCardTypeEnum.TCC80:
    case NSCardTypeEnum.N4H:
    case NSCardTypeEnum.T10N:
    case NSCardTypeEnum.T20N:
    case NSCardTypeEnum.T10Plus_GL:
    case NSCardTypeEnum.VirtualSender:
    case NSCardTypeEnum.Thundervier_S1:
      return 1;
    case NSCardTypeEnum.Controller:
    case NSCardTypeEnum.HDMICard:
    case NSCardTypeEnum.E500:
    case NSCardTypeEnum.KT3:
    case NSCardTypeEnum.MCTRL660_ROE:
    case NSCardTypeEnum.SD2000E:
    case NSCardTypeEnum.MCTRL600_A:
    case NSCardTypeEnum.TVSend_4K:
    case NSCardTypeEnum.TU15Pro:
    case NSCardTypeEnum.TU15:
    case NSCardTypeEnum.SMP4Pro:
    case NSCardTypeEnum.TV4:
    case NSCardTypeEnum.NovaProHD:
    case NSCardTypeEnum.VP200:
    case NSCardTypeEnum.V900:
    case NSCardTypeEnum.VX4:
    case NSCardTypeEnum.VX4S:
    case NSCardTypeEnum.VX5:
    case NSCardTypeEnum.K4:
    case NSCardTypeEnum.K4S:
    case NSCardTypeEnum.VD43:
    case NSCardTypeEnum.VX4U:
    case NSCardTypeEnum.K4U:
    case NSCardTypeEnum.K4A:
    case NSCardTypeEnum.V960:
    case NSCardTypeEnum.VX400S:
    case NSCardTypeEnum.K4S_N:
    case NSCardTypeEnum.VX4S_N:
    case NSCardTypeEnum.VX400:
    case NSCardTypeEnum.VX400SN:
    case NSCardTypeEnum.DSP400:
    case NSCardTypeEnum.VC4:
    case NSCardTypeEnum.VX400Pro:
    case NSCardTypeEnum.CMS260:
    case NSCardTypeEnum.VC4S:
    case NSCardTypeEnum.VS1:
    case NSCardTypeEnum.MGT400:
    case NSCardTypeEnum.SGS400:
    case NSCardTypeEnum.JZ_AX100:
    case NSCardTypeEnum.T6:
    case NSCardTypeEnum.T8:
    case NSCardTypeEnum.T80:
    case NSCardTypeEnum.T6H:
    case NSCardTypeEnum.T8H:
    case NSCardTypeEnum.T60:
    case NSCardTypeEnum.DS_D40T04_N:
    case NSCardTypeEnum.DS_D43T04_N:
    case NSCardTypeEnum.T60_J:
    case NSCardTypeEnum.AD30:
      return 4;
    case NSCardTypeEnum.MCTRL660_Pro:
    case NSCardTypeEnum.PJ1:
    case NSCardTypeEnum.MCTRL700Pro:
    case NSCardTypeEnum.E510:
    case NSCardTypeEnum.MSD700_1:
    case NSCardTypeEnum.Mee210:
    case NSCardTypeEnum.TU20Pro:
    case NSCardTypeEnum.AMPS200N:
    case NSCardTypeEnum.TU20:
    case NSCardTypeEnum.SMP6Pro:
    case NSCardTypeEnum.ArtMorph_PLAY:
    case NSCardTypeEnum.TVctrl_230R:
    case NSCardTypeEnum.VX6:
    case NSCardTypeEnum.VX5S:
    case NSCardTypeEnum.VX6S:
    case NSCardTypeEnum.K6s:
    case NSCardTypeEnum.V1060:
    case NSCardTypeEnum.UTA3000:
    case NSCardTypeEnum.VX600:
    case NSCardTypeEnum.V1060n:
    case NSCardTypeEnum.DSP600:
    case NSCardTypeEnum.VC6:
    case NSCardTypeEnum.V6:
    case NSCardTypeEnum.VC6Pro:
    case NSCardTypeEnum.VX600Pro:
    case NSCardTypeEnum.CMS390:
    case NSCardTypeEnum.V980:
    case NSCardTypeEnum.MGT600:
    case NSCardTypeEnum.SGS600:
    case NSCardTypeEnum.HDMICard6P:
      return 6;
    case NSCardTypeEnum.MCTRLR5:
    case NSCardTypeEnum.KT8:
    case NSCardTypeEnum.KT16C:
    case NSCardTypeEnum.KT16_ZM:
    case NSCardTypeEnum.Mee400C:
    case NSCardTypeEnum.Nova3DHD:
    case NSCardTypeEnum.NovaProHD_II:
    case NSCardTypeEnum.K8:
    case NSCardTypeEnum.V8:
    case NSCardTypeEnum.E8000_2:
      return 8;
    case NSCardTypeEnum.TU30Pro:
    case NSCardTypeEnum.TU30:
    case NSCardTypeEnum.VX1000:
    case NSCardTypeEnum.V1160:
    case NSCardTypeEnum.VC10:
    case NSCardTypeEnum.V10:
    case NSCardTypeEnum.VC10Pro:
    case NSCardTypeEnum.VX1000Pro:
    case NSCardTypeEnum.SGS3400_10:
    case NSCardTypeEnum.PD3_S10:
    case NSCardTypeEnum.VX1000Plus:
    case NSCardTypeEnum.CMS650:
    case NSCardTypeEnum.MGT1000:
    case NSCardTypeEnum.SGS1000:
      return 10;
    case NSCardTypeEnum.Mee310:
    case NSCardTypeEnum.Mee350:
    case NSCardTypeEnum.V12:
      return 12;
    case NSCardTypeEnum.MCTRL4K:
    case NSCardTypeEnum.MCTRL1600:
    case NSCardTypeEnum.LP10SD1600:
    case NSCardTypeEnum.KT8E:
    case NSCardTypeEnum.MP8_JF:
    case NSCardTypeEnum.FTSC4000_E:
    case NSCardTypeEnum.Mee200:
    case NSCardTypeEnum.K16:
    case NSCardTypeEnum.ProUHD_Jr:
    case NSCardTypeEnum.V1260:
    case NSCardTypeEnum.Prime_4K:
    case NSCardTypeEnum.VX16s:
    case NSCardTypeEnum.V1260n:
    case NSCardTypeEnum.V16:
    case NSCardTypeEnum.VC16:
    case NSCardTypeEnum.VC16Pro:
    case NSCardTypeEnum.ProUHD:
    case NSCardTypeEnum.E8000_3:
    case NSCardTypeEnum.H9:
    case NSCardTypeEnum.MGT1600:
    case NSCardTypeEnum.SGS1600:
    case NSCardTypeEnum.H9_Planar:
      return 16;
    case NSCardTypeEnum.MCTRL2000:
    case NSCardTypeEnum.MTX4000:
    case NSCardTypeEnum.TU40Pro:
    case NSCardTypeEnum.TU40:
    case NSCardTypeEnum.TU4K:
    case NSCardTypeEnum.TU4KPro:
    case NSCardTypeEnum.SMP20Pro:
    case NSCardTypeEnum.K20:
    case NSCardTypeEnum.VX2000Pro:
    case NSCardTypeEnum.SGS3400_20:
    case NSCardTypeEnum.PD3_S20:
    case NSCardTypeEnum.HC20Pro:
    case NSCardTypeEnum.V20:
    case NSCardTypeEnum.H_20:
    case NSCardTypeEnum.MGT2000:
    case NSCardTypeEnum.SGS2000:
    case NSCardTypeEnum.TAISHAN_4xFiber:
    case NSCardTypeEnum.H_20_Planar:
    case NSCardTypeEnum.TwoInOne:
      return 20;
    case NSCardTypeEnum.KT16E_CE:
    case NSCardTypeEnum.V2460:
    case NSCardTypeEnum.VC24:
    case NSCardTypeEnum.V24:
    case NSCardTypeEnum.VC24Pro:
      return 24;
    case NSCardTypeEnum.KT16E:
    case NSCardTypeEnum.Mee400:
    case NSCardTypeEnum.Mee400HPro:
    case NSCardTypeEnum.DS_D43V32:
    case NSCardTypeEnum.V32:
    case NSCardTypeEnum.H_4xFiber:
    case NSCardTypeEnum.P_4xFiber:
      return 32;
    case NSCardTypeEnum.K40:
    case NSCardTypeEnum.V40:
    case NSCardTypeEnum.H_8xFiber:
    case NSCardTypeEnum.TAISHAN_8xFiber:
      return 40;
    case NSCardTypeEnum.AL_4xFiber:
      return tenGigabitPorts ? 4 : 40;
    default:
      return 2;
  }
};
