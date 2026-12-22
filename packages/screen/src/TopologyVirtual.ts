// cspell:words BGGR Cofig GBRG GRBG RGGB unknow
import { Request } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import { SubpixelLightPointLayoutEnum as Layout } from '@novastar/native/SubpixelLightPointLayout';
import { SubpixelLightPointModeEnum as Mode } from '@novastar/native/SubpixelLightPointMode';
import { VirtualModeParams } from '@novastar/native/VirtualModeParams';
import { makeStruct } from '@novastar/native/common';

import type { SessionAPI } from './Session';
import { checked } from './TopologyRegions';
import { isSimpleScreen, isStandardScreen, type LEDDisplayInfo } from './common';

// VirtualModeParams.SetVirtualMap, Nova.LCT.GigabitSystem.DataClass.dll.
const modes = [
  Mode.Light_Three_Mode1,
  Mode.Light_Three_Mode2,
  Mode.Light_Six_Mode1,
  Mode.Light_Six_Mode2,
  Mode.Light_Six_Mode3,
  Mode.Light_Six_Mode4,
  Mode.Light_Four_Mode,
  Mode.Light_Eight_Mode1,
  Mode.Light_Eight_Mode2,
  Mode.Light_Eight_Mode3,
  Mode.Light_Eight_Mode4,
  Mode.Light_Three_Mode3,
  Mode.Light_Three_Mode4,
];
function lightAddress(map: number) {
  if (map === 129 || map === 130 || map === 140 || map === 141)
    return AddressMapping.VirtualLightModeAddrNew_THREE;
  if (map >= 131 && map <= 134) return AddressMapping.VirtualLightModeAddrNew_SIX;
  if (map >= 136 && map <= 139) return AddressMapping.VirtualLightModeAddrNew_EIGHT;
  return AddressMapping.VirtualLightModeAddrNew_FOUR;
}

/** Physical sender of the first cabinet, as used in ScreenInfoAccessor.NewSoftSpaceReadCompeleteCallBack. */
export function firstTopologySender(screen: LEDDisplayInfo): number | undefined {
  if (isSimpleScreen(screen)) return screen.SenderIndex ?? 0;
  const region = (
    isStandardScreen(screen) ? screen.ScannerRegionList : screen.ScanBoardRegionInfoList
  )[0];
  return region ? (region.SenderIndex ?? 0) : undefined;
}

/**
 * Read the NSSD sender map and, when nonzero, its two related bytes. A recognized map indicates
 * the active subpixel mode. Preserve that enabled state when using the resulting snapshot for replay.
 * @see Nova.LCT.GigabitSystem.CommonInfoAccessor.dll — NewSoftSpaceBasicAccessor.OnReadVirtualDataInfoCompleted
 */
export async function readTopologyVirtualMode(
  session: SessionAPI,
  sender: number,
): Promise<VirtualModeParams> {
  const read = async (address: number): Promise<number> => {
    const req = new Request(AddressMapping.VirtualLenNewOccupancy, 'ReadTopologyVirtualMode');
    req.destination = sender;
    req.address = address;
    const packet = await session.connection.send(req);
    if (packet.data.length !== 1) throw new RangeError('Invalid sender virtual mode response');
    return packet.data[0];
  };
  const map = await read(AddressMapping.VirtualMapAddrNew);
  // On our MCTRL660 Pro a disabled map reads as zero, then VirtualModeAddrNew times out.
  // Use the inactive defaults from NovaLCT 5.9.4, Nova.LCT.GigabitSystem.DataClass.dll,
  // VirtualModeParams. The disabled write path only replays VirtualMapAddrNew.
  if (map === 0)
    return makeStruct(VirtualModeParams, {
      IsVirtualScreen: false,
      VirtualMapNew: map,
      SubpixelLightPointMode: Mode.unknow,
    });
  const subpixel = await read(AddressMapping.VirtualModeAddrNew);
  const rgb = await read(lightAddress(map));
  const mode = modes[map - 129] ?? Mode.unknow;
  const four = [Layout.GRBG, Layout.GBRG, Layout.RGGB, Layout.BGGR];
  const other = [Layout.RGB, Layout.RBG, Layout.GRB, Layout.GBR, Layout.BRG, Layout.BGR];
  let layout = Layout.RBG;
  if (mode === Mode.Light_Four_Mode) layout = four[rgb] ?? Layout.unknow;
  else if (mode !== Mode.unknow) layout = other[rgb] ?? Layout.RGB;
  return {
    IsVirtualScreen: mode !== Mode.unknow,
    VirtualMapNew: map as VirtualModeParams['VirtualMapNew'],
    SubpixelModeNew: subpixel as VirtualModeParams['SubpixelModeNew'],
    RGBModeNew: rgb as VirtualModeParams['RGBModeNew'],
    SubpixelLightPointMode: mode,
    SubpixelLightPointLayout: layout,
  };
}

/** ScreenCofigAccessorNew.SetHWVirtualMapNew, SetHWVirtualEnableNew and SetHWVirtualLightModeNew. */
export function virtualModeCommands(sender: number, params: VirtualModeParams): Request[] {
  const write = (address: number, value: number): Request => {
    const req = new Request(
      [checked(value, 'virtual mode byte', 0, 255)],
      false,
      'SetTopologyVirtualMode',
    );
    req.destination = sender;
    req.address = address;
    return req;
  };
  const map = params.IsVirtualScreen ? (params.VirtualMapNew ?? 0) : 0;
  const result = [write(AddressMapping.VirtualMapAddrNew, map)];
  if (params.IsVirtualScreen) {
    if (!modes[map - 129]) throw new RangeError('Unsupported subpixel map');
    result.push(
      write(AddressMapping.VirtualModeAddrNew, params.SubpixelModeNew),
      write(lightAddress(map), params.RGBModeNew ?? 0),
    );
  }
  return result;
}
