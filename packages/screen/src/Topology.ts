// cspell:words Cofig DDVI FTSC Recaculate TAISHAN
import { delay, Request } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import { CardTypeEnum } from '@novastar/native/CardType';
import MaxValue from '@novastar/native/MaxValue';
import { NSCardTypeEnum as Model } from '@novastar/native/NSCardType';
import type { SenderRedundancyInfo } from '@novastar/native/SenderRedundancyInfo';
import SpecialPackTimeOut from '@novastar/native/SpecialPackTimeOut';
import SystemAddress from '@novastar/native/SystemAddress';
import type { VirtualModeParams } from '@novastar/native/VirtualModeParams';
import { VirtualModeTypeEnum } from '@novastar/native/VirtualModeType';
import setControlHeight from '@novastar/native/api/SetControlHeight';
import setControlWidth from '@novastar/native/api/SetControlWidth';
import setDviHeight from '@novastar/native/api/SetDviHeight';
import setDviOffsetX from '@novastar/native/api/SetDviOffsetX';
import setDviOffsetY from '@novastar/native/api/SetDviOffsetY';
import setDviWidth from '@novastar/native/api/SetDviWidth';
import positionTable from '@novastar/native/api/SetEthernetPortScannerXYBuffer';
import setCount from '@novastar/native/api/SetNumberOfCardOrScanBoardInPort';
import setPortEnable from '@novastar/native/api/SetPortEnable';
import setPortHeight from '@novastar/native/api/SetPortHeight';
import setPortOffsetX from '@novastar/native/api/SetPortOffsetX';
import setPortOffsetY from '@novastar/native/api/SetPortOffsetY';
import setPortWidth from '@novastar/native/api/SetPortWidth';
import setRealDviWidth from '@novastar/native/api/SetRealDviWidth';
import recalculate from '@novastar/native/api/SetRecaculateParameter';
import setComplex from '@novastar/native/api/SetSender_ComplexCfgScreenFlagSpace';
import setScale from '@novastar/native/api/SetScaleInfo';
import setVirtual from '@novastar/native/api/SetVirtualEnable';
import setVirtualMap from '@novastar/native/api/SetVirtualMap';

import { GetPortNumber, IsSaveScreenCfgToHW, IsSystemController } from './CustomTransform';
import type { DeviceInfo } from './DeviceInfo';
import type { SessionAPI } from './Session';
import {
  hasDviAreas,
  hasInputWriter,
  inputCommands,
  inputPortCommands,
  inputRegions,
  rightEyeStart,
} from './TopologyInputs';
import { bounds, checked, type Rect, screenCards, type TopologyCard } from './TopologyRegions';
import { virtualModeCommands } from './TopologyVirtual';
import { isComplexScreen, isStandardScreen } from './common';
import type { ScrConfig } from './screenConfigFile';

// ScreenCofigAccessorNew.Set3DDVIOffset and ScreenConfigAccessorFactory.GetScreenConfigAccessor.
const multiInputSenders = new Set([
  Model.MCTRL1600,
  Model.FTSC4000_E,
  Model.KT16_ZM,
  Model.SD2000E,
  Model.E8000_1,
  Model.E8000_2,
  Model.E8000_3,
  Model.LP10SD1600,
  Model.MCTRL2000,
]);
const rightEyeSenders = new Set([
  Model.MCTRL4K,
  Model.KT8,
  Model.Mee200,
  Model.Mee400,
  Model.Mee400HPro,
  Model.Mee400C,
  Model.KT16E,
  Model.KT8E,
  Model.KT20L,
  Model.KT16C,
]);
const videoSenders = new Set([
  Model.K16,
  Model.H_4xFiber,
  Model.H_8xFiber,
  Model.AL_4xFiber,
  Model.TAISHAN_8xFiber,
  Model.TAISHAN_4xFiber,
  Model.P_4xFiber,
  Model.H9,
  Model.H9_Planar,
  Model.H_20,
  Model.H_20_Planar,
  Model.Prime_4K,
  Model.ProUHD_Jr,
]);

// Sender3DService.Get3DModel (Nova.LCT.GigabitSystem.LEDScreenConfig.dll).
const stereoSourceAddress = 0x02000042;
const verticallyStackedSource = 8;

type Route = { sender: number; port: number };
const routeKey = (sender: number, port: number) => `${sender}/${port}`;

/** Snapshot of the addressed geometry writes and recalculation commands, created before hardware I/O. */
export type PreparedTopology = {
  readonly geometry: readonly Request[];
  readonly recalculate: readonly Request[];
};

/** ScannerPositionFileCreator.WriteScannerPositionFile and TGProtocolParser.SetEthernetPortScannerXY (file overload). */
function positionRequest(target: Route, cards: TopologyCard[], area: Rect): Request {
  const data = Buffer.alloc(MaxValue.MAX_PORT_LOADED_COUNT * 4);
  for (let i = 0; i < MaxValue.MAX_PORT_LOADED_COUNT; i += 1) {
    const card = cards[i % cards.length];
    data.writeUInt16LE(card.x - area.x, i * 4);
    data.writeUInt16LE(card.y - area.y, i * 4 + 2);
  }
  return positionTable(target.sender, false, target.port, data);
}

/**
 * Prepare the standard DVI and Ethernet port topology for all screens. Coordinates and sizes are in
 * pixels and device addresses are zero-based. Existing redundant ports mirror sender geometry.
 * Per-input DVI geometry follows the detected sender model and selected input mode.
 * @see Nova.LCT.GigabitSystem.HardwareCaculator.dll — HardwareDistributionCaculator.GetSenderAllRegionInfo
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScreenCofigAccessor.SendScreenInfoToHW
 */
export function prepareTopology(
  config: ScrConfig,
  devices: readonly Readonly<DeviceInfo>[],
  redundancy: readonly Readonly<SenderRedundancyInfo>[] = [],
  verticalSenders: ReadonlySet<number> = new Set(),
): PreparedTopology {
  if (!config.screens.length) throw new RangeError('Topology contains no screens');
  if (config.modulations?.some((m) => m.IsUseDistributor))
    throw new Error('Distributor topology requires distributor configuration');
  const validateRoute = (sender: number, port: number): void => {
    checked(sender, 'sender', 0, SystemAddress.SENDER_BROADCAST_ADDRESS - 1);
    const device = devices[sender];
    if (
      !device ||
      (!IsSystemController(device.model) &&
        !videoSenders.has(device.model) &&
        !rightEyeSenders.has(device.model) &&
        !multiInputSenders.has(device.model))
    )
      throw new Error(`Missing topology sender ${sender}`);

    checked(port, 'port', 0, (device.portCount ?? GetPortNumber(device.model)) - 1);
  };
  const masters = new Map<number, TopologyCard[]>();
  const videoSizes = new Map<number, { width: number; height: number }>();
  const complex = new Set<number>();
  const virtual = new Map<
    number,
    { mode: VirtualModeTypeEnum; map: number; params?: VirtualModeParams }
  >();
  for (const screen of config.screens) {
    const mode = screen.VirtualMode ?? VirtualModeTypeEnum.Disable;
    if (!Object.values(VirtualModeTypeEnum).includes(mode) || mode === VirtualModeTypeEnum.Unknown)
      throw new Error('Invalid virtual screen mode');
    const map = checked(screen.ScrAdjustParams?.VirtualMap ?? 228, 'virtual map', 0, 255);
    const selectedCards = screenCards(screen);
    if (isStandardScreen(screen)) {
      const rect = bounds(
        screen.ScannerRegionList.map((r) => ({
          x: r.X ?? 0,
          y: r.Y ?? 0,
          width: r.Width,
          height: r.Height,
        })),
      );
      const width = rect.x + rect.width - (screen.X ?? 0);
      const height = rect.y + rect.height - (screen.Y ?? 0);
      for (const sender of new Set(selectedCards.map((c) => c.sender))) {
        const previous = videoSizes.get(sender);
        videoSizes.set(sender, {
          width: Math.max(width, previous?.width ?? 0),
          height: Math.max(height, previous?.height ?? 0),
        });
      }
    }
    for (const card of selectedCards) {
      validateRoute(card.sender, card.port);
      if (isComplexScreen(screen)) complex.add(card.sender);
      const previous = virtual.get(card.sender);
      if (
        previous &&
        (previous.mode !== mode || (mode !== VirtualModeTypeEnum.Disable && previous.map !== map))
      )
        throw new Error('Conflicting virtual modes on one sender');
      const params = screen.VirtualModeParams;
      if (
        previous &&
        (previous.params?.IsVirtualScreen !== params?.IsVirtualScreen ||
          previous.params?.VirtualMapNew !== params?.VirtualMapNew ||
          previous.params?.RGBModeNew !== params?.RGBModeNew ||
          previous.params?.SubpixelModeNew !== params?.SubpixelModeNew)
      )
        throw new Error('Conflicting subpixel modes on one sender');
      virtual.set(card.sender, { mode, map, params });
      if (!masters.has(card.sender)) masters.set(card.sender, []);
      masters.get(card.sender)!.push(card);
    }
  }
  const usedPorts = new Set(
    [...masters.values()].flatMap((cards) => cards.map((c) => routeKey(c.sender, c.port))),
  );
  const backups = new Map<string, Route>();
  const backupPorts = new Set<string>();
  const mirrorOwner = new Map<number, number>();
  for (const row of redundancy) {
    const {
      MasterSenderIndex: master,
      MasterPortIndex: port,
      SlaveSenderIndex: sender,
      SlavePortIndex: slavePort,
    } = row;
    if (
      master === undefined ||
      port === undefined ||
      sender === undefined ||
      slavePort === undefined
    )
      throw new Error('Incomplete redundancy mapping');
    const key = routeKey(master, port);
    if (!usedPorts.has(key)) continue;
    validateRoute(sender, slavePort);
    const slave = routeKey(sender, slavePort);
    if (backups.has(key) || usedPorts.has(slave) || backupPorts.has(slave))
      throw new Error('Conflicting redundant ports');
    if (
      master !== sender &&
      (masters.has(sender) || (mirrorOwner.has(sender) && mirrorOwner.get(sender) !== master))
    )
      throw new Error('Conflicting redundant sender geometry');
    mirrorOwner.set(sender, master);
    backups.set(key, { sender, port: slavePort });
    backupPorts.add(slave);
  }
  const geometry: Request[] = [];
  const portGeometry: Request[] = [];
  const positions: Request[] = [];
  const receiverSizes: Request[] = [];
  const recalculations: Request[] = [];
  for (const [sender, cards] of masters) {
    const area = bounds(cards);
    const inputWriter = hasInputWriter(devices[sender]);
    const dviAreas = hasDviAreas(devices[sender].model);
    const inputs = inputWriter || dviAreas ? inputRegions(cards) : undefined;
    const dviTargets = new Set([
      sender,
      ...[...mirrorOwner].filter(([, owner]) => owner === sender).map(([slave]) => slave),
    ]);
    for (const dst of dviTargets) {
      const model = devices[dst].model;
      const dviSize = videoSenders.has(model) ? (videoSizes.get(sender) ?? area) : area;
      if (model === Model.MCTRLR5) {
        const rotation = new Request([0], false, 'CloseRotate');
        rotation.destination = dst;
        rotation.address = AddressMapping.CabinetRotationAddr;
        geometry.push(rotation);
      }
      if (rightEyeSenders.has(model) || dviAreas)
        geometry.push(rightEyeStart(dst, area, verticalSenders.has(dst)));
      const { mode, map, params } = virtual.get(sender)!;
      if (IsSaveScreenCfgToHW(devices[dst].model))
        geometry.push(setComplex(dst, false, complex.has(sender)));
      if (params) geometry.push(...virtualModeCommands(dst, params));
      else {
        geometry.push(setVirtual(dst, false, mode));
        if (mode !== VirtualModeTypeEnum.Disable) geometry.push(setVirtualMap(dst, false, map));
      }
      if (inputs)
        geometry.push(
          ...inputCommands(
            dst,
            inputs,
            inputWriter,
            dviAreas,
            dst === sender,
            verticalSenders.has(dst),
          ),
        );
      if (inputWriter && inputs) {
        if (redundancy.length) {
          const corrected = bounds(
            Array.from(inputs.values(), ({ area: input, group }) => {
              const origin = group[group.length - 1].inputOrigin!;
              return { ...input, x: input.x - origin.x, y: input.y - origin.y };
            }),
          );
          geometry.push(
            setDviWidth(
              dst,
              false,
              checked(Math.ceil(corrected.width / 8) * 8, 'aligned DVI width'),
              0,
            ),
          );
        }
      } else {
        geometry.push(
          setDviOffsetX(dst, false, area.x, 0),
          setDviOffsetY(dst, false, area.y, 0),
          setDviWidth(
            dst,
            false,
            checked(Math.ceil(dviSize.width / 8) * 8, 'aligned DVI width'),
            0,
          ),
        );
      }
      geometry.push(
        setDviHeight(dst, false, checked(dviSize.height, 'DVI height', 1), 0),
        setRealDviWidth(dst, false, checked(dviSize.width, 'DVI width', 1)),
      );
    }
    const ports = new Map<number, TopologyCard[]>();
    for (const card of cards) {
      if (!ports.has(card.port)) ports.set(card.port, []);
      ports.get(card.port)!.push(card);
    }
    for (const [port, chain] of ports) {
      chain.sort((a, b) => a.card - b.card);
      if (chain.some((card, i) => i !== card.card))
        throw new RangeError(
          `Duplicate or missing receiving card on sender ${sender}, port ${port}`,
        );
      const box = bounds(chain);
      const routes: Route[] = [{ sender, port }];
      const slave = backups.get(routeKey(sender, port));
      if (slave) routes.push(slave);
      for (const dst of routes) {
        if (inputWriter && inputs) {
          portGeometry.push(
            ...inputPortCommands(dst.sender, dst.port, dst === routes[0], chain, inputs),
          );
        } else {
          portGeometry.push(
            setPortOffsetX(dst.sender, false, box.x - area.x, dst.port),
            setPortOffsetY(dst.sender, false, box.y - area.y, dst.port),
            setPortWidth(dst.sender, false, box.width, dst.port),
            setPortHeight(dst.sender, false, box.height, dst.port),
            setCount(dst.sender, false, chain.length, dst.port, CardTypeEnum.Scanner_Card),
          );
          if (dst === routes[0]) portGeometry.push(setPortEnable(dst.sender, false, 0, dst.port));
        }
        positions.push(positionRequest(dst, chain, box));
      }
      for (const card of chain) {
        receiverSizes.push(
          setScale(sender, port, card.card, false, card.scale),
          setControlWidth(sender, port, card.card, false, card.width),
          setControlHeight(sender, port, card.card, false, card.height),
        );
        // ScreenCofigAccessorNew.SendRecaculateParameters writes 0xAA. Address only the supplied cards.
        recalculations.push(recalculate(sender, port, card.card, false, 0xaa));
      }
    }
  }
  for (const request of [
    ...geometry,
    ...portGeometry,
    ...positions,
    ...receiverSizes,
    ...recalculations,
  ]) {
    const maxLength = devices[request.destination].maxPackageSize;
    if (maxLength) request.maxLength = checked(maxLength, 'maximum packet size', 1);
  }
  return {
    geometry: [...geometry, ...portGeometry, ...positions, ...receiverSizes],
    recalculate: recalculations,
  };
}

/**
 * Validate every active geometry command, then read the live source orientation where it changes
 * the sender's right-eye coordinates. Sender3DService.Get3DModel in
 * Nova.LCT.GigabitSystem.LEDScreenConfig.dll uses byte 8 for vertically stacked input.
 */
export async function prepareLiveTopology(
  session: SessionAPI,
  config: ScrConfig,
  devices: readonly Readonly<DeviceInfo>[],
  redundancy: readonly Readonly<SenderRedundancyInfo>[] = [],
): Promise<PreparedTopology> {
  const horizontal = prepareTopology(config, devices, redundancy);
  const stereoSenders = new Set(
    horizontal.geometry
      .filter(
        (r) =>
          r.address === AddressMapping.DVIRightStartInfoAddr &&
          (rightEyeSenders.has(devices[r.destination].model) ||
            hasDviAreas(devices[r.destination].model)),
      )
      .map((r) => r.destination),
  );
  const vertical = new Set<number>();
  for (const sender of stereoSenders) {
    const read = new Request(1, 'ReadTopologyVideoSource');
    read.destination = sender;
    read.address = stereoSourceAddress;
    // eslint-disable-next-line no-await-in-loop
    const reply = await session.connection.send(read);
    if (reply.data.length !== 1) throw new RangeError('Invalid sender video source response');
    if (reply.data[0] === verticallyStackedSource) vertical.add(sender);
  }
  return vertical.size ? prepareTopology(config, devices, redundancy, vertical) : horizontal;
}

/** Apply previously prepared active geometry. Stops at the first device error. Earlier writes may already be active. */
export async function applyPreparedTopology(
  session: SessionAPI,
  prepared: PreparedTopology,
): Promise<void> {
  for (const request of prepared.geometry) {
    // eslint-disable-next-line no-await-in-loop
    await session.connection.send(request);
  }
  await delay(50);
  for (const request of prepared.recalculate) {
    // eslint-disable-next-line no-await-in-loop
    await session.connection.send(request);
  }
  await delay(SpecialPackTimeOut.RECACULATE_PARAMS * 1000);
}
