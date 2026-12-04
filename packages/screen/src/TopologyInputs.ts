// cspell:words Cofig Datas DDVI DVIWH FTSC Oneport
import { Request } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import { DviSelectModeEnum } from '@novastar/native/DviSelectMode';
import { NSCardTypeEnum as Model } from '@novastar/native/NSCardType';
import SystemAddress from '@novastar/native/SystemAddress';
import setPortOfDvi from '@novastar/native/api/SetPortOfDVI';
import writeDviSize from '@novastar/native/api/WriteDVIWHOf1600Info';
import writeDviOrigin from '@novastar/native/api/WriteDviOf1600OffestInfo';
import setPortEnable from '@novastar/native/api/SetPortEnable';
import setCount from '@novastar/native/api/SetNumberOfCardOrScanBoardInPort';
import { CardTypeEnum } from '@novastar/native/CardType';

import type { DeviceInfo } from './DeviceInfo';
import { bounds, checked, type Rect, type TopologyCard } from './TopologyRegions';

// ScreenConfigAccessorFactory.GetScreenConfigAccessor selects E8000GetPackageHelper for these inputs.
const always = new Set([Model.E8000_1, Model.E8000_2, Model.E8000_3]);
export const hasDviAreas = (model: number): boolean =>
  [
    Model.MCTRL1600,
    Model.FTSC4000_E,
    Model.LP10SD1600,
    Model.KT16_ZM,
    Model.MCTRL2000,
    Model.SD2000E,
  ].includes(model);
export const hasInputWriter = (device: Readonly<DeviceInfo>): boolean =>
  always.has(device.model) ||
  (hasDviAreas(device.model) &&
    (device.dviSelect === DviSelectModeEnum.DVI ||
      (device.dviSelect === DviSelectModeEnum.Dual_DVI &&
        ![Model.KT16_ZM, Model.MCTRL2000].includes(device.model))));

/** SingleDVIScreenConfigAccessor.GetSenderDVIScreenOffset and E8000GetPackageHelper.GetDVIRegionsWriteDatas. */
export function inputRegions(cards: TopologyCard[]) {
  const groups = new Map<number, TopologyCard[]>();
  for (const card of cards) {
    const input = checked(card.input ?? 0, 'DVI input number', 1, 4);
    if (!groups.has(input)) groups.set(input, []);
    groups.get(input)!.push(card);
  }
  return new Map(
    [...groups].map(([input, group]) => [
      input,
      { area: bounds(group.map((c) => c.source ?? c)), group },
    ]),
  );
}

const words = (values: number[]) => {
  const data = Buffer.alloc(values.length * 2);
  values.forEach((value, i) => data.writeUInt16LE(checked(value, 'DVI region'), i * 2));
  return data;
};

/** Write the 5.9.4 per-input coordinates and 2D right-eye offsets to the selected sender. */
export function inputCommands(
  dst: number,
  regions: ReturnType<typeof inputRegions>,
  writeOrigins: boolean,
  writeAreas: boolean,
  master: boolean,
  vertical: boolean,
): Request[] {
  const requests: Request[] = [];
  for (const [input, { area, group }] of regions) {
    const first = group[0];
    const last = group[group.length - 1];
    if (writeAreas && master) {
      // ScreenCofigAccessorNew.SetDviArea uses this literal; MGEnParmAddr is an unrelated receiver register.
      const senderDviAreaBase = 0x0200017c;
      const request = new Request(
        words([
          area.x + (first.areaOffset?.x ?? 0),
          area.y + (first.areaOffset?.y ?? 0),
          area.width,
          area.height,
        ]),
        false,
        'SetDviArea',
      );
      request.destination = dst;
      request.port = first.port;
      request.rcvIndex = SystemAddress.SCANBOARD_BROADCAST_ADDRESS;
      request.address = senderDviAreaBase + (input - 1) * 10;
      requests.push(request);
    }
    if (writeOrigins) {
      // GetDVIDeviationInfoDic keeps the last nonzero deviation for a sender/input.
      const deviations = group.filter((c) => c.offset && (c.offset.x || c.offset.y));
      const offset = deviations[deviations.length - 1]?.offset;
      const x = checked(area.x - (last.inputOrigin?.x ?? 0) + (offset?.x ?? 0), 'DVI X');
      const y = checked(area.y - (last.inputOrigin?.y ?? 0) + (offset?.y ?? 0), 'DVI Y');
      requests.push(writeDviOrigin(dst, false, x, y, input));
      if (master) {
        const size = checked(
          vertical ? area.height + (offset?.y ?? 0) : area.width + (offset?.x ?? 0),
          'DVI right-eye offset',
        );
        requests.push(writeDviSize(dst, false, size % 256, Math.floor(size / 256), input));
      }
    }
  }
  return requests;
}

/** E8000GetPackageHelper.GetOneportInfoWriteDatas and GetSetPortOfDVI. */
export function inputPortCommands(
  dst: number,
  port: number,
  master: boolean,
  chain: TopologyCard[],
  regions: ReturnType<typeof inputRegions>,
): Request[] {
  const input = chain[0].input!;
  if (chain.some((card) => card.input !== input))
    throw new Error('One output port cannot select multiple DVI inputs');
  const area = regions.get(input)!.area;
  const box = bounds(chain.map((c) => c.source ?? c));
  const data = words([box.width, box.height, box.x - area.x, box.y - area.y]);
  const request = new Request(
    master ? Buffer.concat([Buffer.alloc(1), data]) : data,
    false,
    'SetPortRegion',
  );
  request.destination = dst;
  request.address = setPortEnable(dst, false, 0, port).address + (master ? 0 : 1);
  return [
    request,
    setCount(dst, false, chain.length, port, CardTypeEnum.Scanner_Card),
    setPortOfDvi(dst, false, input - 1, port),
  ];
}

export function rightEyeStart(sender: number, area: Rect, vertical: boolean): Request {
  const request = new Request(
    words([vertical ? area.y + area.height : area.x + area.width, 0, 0, 0]),
    false,
    'Set3DDVIOffset',
  );
  request.destination = sender;
  request.address = AddressMapping.DVIRightStartInfoAddr;
  return request;
}
