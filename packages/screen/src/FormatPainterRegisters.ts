// cspell:ignore Canbinet Grop Lenth Muti RAMB xbit
import Address from '@novastar/native/AddressMapping';
import Scanner from '@novastar/native/AddressMappingScanner';
import { GammaStateEnum } from '@novastar/native/GammaState';
import { VideoSourceModeEnum } from '@novastar/native/VideoSourceMode';

export type RegisterRange = readonly [address: number, length: number];

const pageSize = 256;

/** The gamma block is selected by video source depth, gamma mode and the X-bit switch. */
export function gammaRange(main: Buffer): RegisterRange {
  const xbit = (main[412] & 0x70) !== 0 && (main[412] & 15) === 5;
  switch (main[263] & 15) {
    case VideoSourceModeEnum.Source8:
      return [
        xbit
          ? Address.Scanner8BitVideoSource22BitOpen24BitGammaAddr
          : Address.Scanner8BitVideoSource24BitGammaAddr,
        3072,
      ];
    case VideoSourceModeEnum.Source10:
      if (main[263] >> 4 !== GammaStateEnum.COMMON)
        return [Address.Scanner10BitHDRVideoSource18Or24BitGammaAddr, 12288];
      return [
        xbit
          ? Address.Scanner10BitVideoSource22BitOpen18Or24BitGammaAddr
          : Address.Scanner10BitVideoSource16BitOr24BitGammaAddr,
        12288,
      ];
    default:
      // InitRegisterAddr followed by the default from CalculateLenth; TBSGammaCalculateLenth leaves it alone.
      return [Address.Scanner8BitVideoSource24BitGammaAddr, 4096];
  }
}

/** Live register order and capability gates from NovaLCT 5.9.4, ScanBoardFormatPainter.dll, FormatPainter.InitRegisterAddr / ReadFormatPainterData. */
export function* formatPainterRanges(capabilities: Buffer, main: Buffer): Generator<RegisterRange> {
  const points = main.readUInt16LE(29);
  const extendedPoints = (capabilities[56] & 1) !== 0 && points > 512;
  const frequency21 = (capabilities[49] & 16) !== 0;
  if (points && !extendedPoints) yield [Address.ModuleRunLineTableAddr, points * 2];
  yield [Address.MonitorGroupSwapInfoAndEnAddr, 68];
  if (extendedPoints) yield [Address.ModuleRunLineTableExtAddr, points * 2];
  if (main[130] === 0 || main[130] === 2) yield [Address.AutoRefreshRateAddr, 6144];
  yield [Address.LightPlankFlashTopologyAddr, 4096];
  yield [Address.ScannerIrCanbinetCfgAddr, 4096];
  yield [Address.LightPlankFlashTopologyAddr1, 2048];
  // The cabinet point table is resolved after the other reads. Keep its file position here.
  if ((main[33] & 1) !== 0) {
    const pointBytes = (main[251] & 16) !== 0 ? 4 : 2;
    yield [
      Address.ScanBoardRunLineTableAddr,
      main[34] * main.readUInt16LE(31) * main[13] * pointBytes,
    ];
  }
  yield [Address.RedGammaTableAddr, 2048];
  yield [Scanner.Scanner_LowSoftSpaceAddr, 512];
  yield [Address.OETableAddr, 512];
  for (const base of [Address.Scanner_MutiChipRamAAddr, Address.Scanner_MutiChipRamBAddr]) {
    for (let page = 3; page >= 0; page -= 1) yield [base + page * pageSize, pageSize];
  }
  if (frequency21) yield [Address.Frequency21RAM10Addr, 1024];
  yield [Address.Scanner_MutiChipRamCAddr, frequency21 ? 128 : 256];
  yield [Address.LowGrayCodeTableAddr, Address.LowGrayCodeTableOccupancy];
  yield [Address.NewOETableAddr, Address.NewOETableOccupancy];
  yield [Address.Scanner_MutiChipRamDAddr, 256];
  yield [Address.WriteConfigRegisterAddrFor2200 + 1024, 1024];
  yield [Address.WriteConfigRegisterAddrFor2200, 1024];
  yield [Address.Scanner_GropSwapBase, 1024];
  yield [Address.IrRegular_DataGroupOutputInfoAddr, 256];
  yield [Address.Module_RemoveChipChannelAddr, 256];
  if ((capabilities[56] & 2) !== 0) yield [Scanner.ExtendLoadParameterAddr, 2048];
  if ((capabilities[40] & 16) !== 0 && (main[0] === 254 || main[0] === 255)) {
    yield gammaRange(main);
  }
  if (![0, 2, 255].includes(main[130])) {
    yield [Address.Frequency21ParamAddr, 8192];
    yield [Address.Frequency21RAMHeaderAddr, 512];
    const frequencyPages = [
      [
        Address.NormalLatRamAddr,
        Address.NormalRAMAAddr,
        Address.NormalRAMBAddr,
        Address.NormalICRegAddr,
        Address.NormalParamRegAddr,
      ],
      [
        Address.PowerOnLatRamAddr,
        Address.PowerOnRAMAAddr,
        Address.PowerOnRAMBAddr,
        Address.PowerOnICRegAddr,
        Address.PowerOnParamRegAddr,
      ],
      [
        Address.SpotCheckLatRamAddr,
        Address.SpotCheckRAMAAddr,
        Address.SpotCheckRAMBAddr,
        Address.SpotCheckICRegAddr,
        Address.SpotCheckParamRegAddr,
      ],
      [
        Address.RBPointLatRamAddr,
        Address.RBPointRAMAAddr,
        Address.RBPointRAMBAddr,
        Address.RBPointICRegAddr,
        Address.RBPointParamRegAddr,
      ],
    ];
    for (const [mode, pages] of frequencyPages.entries()) {
      for (const [index, address] of pages.entries())
        yield [address, mode > 0 && index === 0 ? 512 : 1024];
    }
  }
  yield [Address.IrRegular_DataGroupOutputInfoAddrNew, 256];
}
