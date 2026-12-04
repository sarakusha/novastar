// cspell:ignore Coefs Exportor oscfg readback readbacks READSCANNERINFO Scaner selfloader Tempreture UCScanBoardPingBoss
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';

import AddressMapping from '@novastar/native/AddressMapping';
import AddressMappingScanner from '@novastar/native/AddressMappingScanner';
import { ChipTypeEnum } from '@novastar/native/ChipType';
import MaxValueInfo from '@novastar/native/MaxValueInfo';
import CommandTimeOut from '@novastar/native/CommandTimeOut';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';
import type { SenderRedundancyInfo } from '@novastar/native/SenderRedundancyInfo';
import createGetScanerFunctionTable from '@novastar/native/api/GetScanerFunctionTable';
import createReadOnePackageSBParameters from '@novastar/native/api/ReadOnePackageSBParameters';

import { IsSystemController } from './CustomTransform';
import type { DeviceInfo } from './DeviceInfo';
import {
  type OscfgConfig,
  type OscfgReceivingCardGroup,
  oscfgTargetKey,
  type OscfgVersion,
} from './OscfgFile';
import { persistReceivingCardConfig, readReceivingCardConfig } from './RcfgxReader';
import { applyReceivingCardConfig } from './RcfgxSender';
import {
  decodeReceivingCardConfig,
  getReceivingCardParameters,
  type ReceivingCardConfig,
} from './ReceivingCardConfig';
import { readbackChipType } from './ReceivingCardPropertyReadback';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import { normalizedRedundancy } from './RedundancyInfo';
import type { SessionAPI } from './Session';
import { applyPreparedTopology, type PreparedTopology, prepareLiveTopology } from './Topology';
import { screenCards } from './TopologyRegions';
import { cloneConfigValue } from './cloneConfigValue';
import type { ScrConfig } from './screenConfigFile';

/** @internal Run an OSCFG operation under the controller's existing operation queue. */
export const withOscfgAccess = Symbol('OSCFG controller access');

/** A loaded ScreenConfigurator or a compatible controller wrapper. */
export interface OscfgController {
  /** Session used for all addressed register operations. */
  readonly session: SessionAPI;
  /** Discovered senders, indexed by device address. */
  readonly devices: ReadonlyArray<Readonly<DeviceInfo>>;
  /** The raw vendor redundancy table, with one-based sender and port indices. */
  readonly reduList: ReadonlyArray<Readonly<Required<SenderRedundancyInfo>>>;
  /** Read the connected topology as SCR. */
  readTopology(): Promise<ScrConfig>;
  /** Update the cached screens once all active geometry writes have been acknowledged. */
  onTopologyApplied?(config: ScrConfig): void;
  /** Prepare and validate the sender software-space image using reads, then return its write. */
  prepareTopologyPersistence?(config: ScrConfig): Promise<() => Promise<void>>;
  /** @internal Pass a scoped controller into an operation holding the queue. */
  [withOscfgAccess]?<T>(operation: (controller: OscfgController) => Promise<T>): Promise<T>;
}

function access<T>(
  controller: OscfgController,
  operation: (scoped: OscfgController) => Promise<T>,
): Promise<T> {
  return controller[withOscfgAccess]?.(operation) ?? operation(controller);
}

/** Options for a live OSCFG capture. Addresses use zero-based sender, port and card indices. */
export interface OscfgExportOptions {
  /** Capture only these cards. By default capture all cards addressed by the read topology. */
  receivingCards?: readonly Readonly<ReceivingCardTarget>[];
  /** Known serial number for the vendor checklist. */
  serialNumber?: string;
  /** Original connection name for NovaLCT `sender.cfg`, for example `COM4`. */
  connectionName?: string;
  version?: OscfgVersion;
  /** Optional export of the current NovaLCT editor configuration, without address assignment. */
  selfloader?: ReceivingCardConfig;
}

/** Select live restore sections explicitly. Card file and target filters can be combined. */
export interface OscfgRestoreOptions {
  /** Apply the SCR topology to active registers. Defaults to false. */
  topology?: boolean;
  /** Request a vendor sender redundancy reconfiguration. Currently rejects before device I/O. */
  sender?: boolean;
  /** Select receiving-card groups or addresses. `true` selects all entries in a complete map. */
  receivingCards?:
    | true
    | {
        filenames?: readonly string[];
        targets?: readonly Readonly<ReceivingCardTarget>[];
      };
  /** Persist after active writes succeed. Topology persistence requires the controller prepare hook. */
  persist?: { topology?: boolean; receivingCards?: boolean };
}

/** The files and addresses confirmed for a selective restore. Preflight issues no writes. */
export interface OscfgRestorePlan {
  readonly topology: boolean;
  readonly receivingCards: readonly {
    readonly filename: string;
    readonly targets: readonly Readonly<ReceivingCardTarget>[];
  }[];
  readonly persistTopology: boolean;
  readonly persistReceivingCards: boolean;
}

function assertConnectedTarget(
  devices: OscfgController['devices'],
  target: ReceivingCardTarget,
): void {
  assertReceivingCardTarget(target);
  const device = devices[target.sender];
  if (!device || !IsSystemController(device.model) || target.port >= device.portCount)
    throw new RangeError(`Receiving-card address is unavailable: ${oscfgTargetKey(target)}`);
}

/** A captured OSCFG together with the original errors for cards listed in its address map. */
export interface OscfgExportResult extends OscfgConfig {
  /** Per-card failures from this capture. OSCFG encodes their addresses in `ReadFail`. */
  readonly readErrors: readonly {
    readonly target: Readonly<ReceivingCardTarget>;
    readonly cause: unknown;
  }[];
}

/**
 * Capture the current SCR topology, sender metadata and addressed RCFGX readbacks into an OSCFG
 * model. Requests are read-only. Read failures are included in the OSCFG address map. Cards are
 * grouped only when their reconstructed RCCB and XML model match.
 * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — DataExportor.GetDiffScanBoardProperty
 */
export async function exportOscfg(
  controller: OscfgController,
  options: OscfgExportOptions = {},
): Promise<OscfgExportResult> {
  const { connectionName, serialNumber, version, selfloader } = options;
  const selected = options.receivingCards?.map((target) => {
    assertReceivingCardTarget(target);
    return { ...target };
  });
  const snapshotVersion = version && { ...version };
  const snapshot = {
    receivingCards: selected,
    connectionName,
    serialNumber,
    version: snapshotVersion,
    selfloader: selfloader && decodeReceivingCardConfig(selfloader.encode()),
  };
  return access(controller, (scoped) => capture(scoped, snapshot));
}

async function capture(
  controller: OscfgController,
  options: OscfgExportOptions,
): Promise<OscfgExportResult> {
  const { session } = controller;
  const { connectionName, serialNumber, version, selfloader } = options;
  const screen = cloneConfigValue(await controller.readTopology());
  const devices = controller.devices.map((device) => device && { ...device });
  const requested =
    options.receivingCards ??
    screen.screens.flatMap((item) =>
      screenCards(item).map(({ sender, port, card }) => ({ sender, port, receivingCard: card })),
    );
  const targets = new Map<string, ReceivingCardTarget>();
  for (const target of requested) {
    assertReceivingCardTarget(target);
    targets.set(oscfgTargetKey(target), { ...target });
  }
  const model = devices.find((device) => device && IsSystemController(device.model))?.model;
  const senderType = model === undefined ? undefined : NSCardTypeEnum[model];
  if (senderType === undefined)
    throw new TypeError('OSCFG export requires a recognized sender model');
  const sender = {
    senderType,
    connectionName,
    redundancy: controller.reduList.map((item) => ({ ...item })),
  };
  const receivingCards: OscfgReceivingCardGroup[] = [];
  const readErrors: Array<OscfgExportResult['readErrors'][number]> = [];
  const byBinary = new Map<
    string,
    Array<OscfgReceivingCardGroup & { targets: ReceivingCardTarget[] }>
  >();
  for (const [address, target] of targets) {
    try {
      assertConnectedTarget(devices, target);
      // eslint-disable-next-line no-await-in-loop
      const config = await readReceivingCardConfig(session, target);
      const binary = config.binary;
      if (!binary) throw new TypeError('Receiving-card readback has no RCCB');
      const hash = createHash('sha256').update(binary).digest('hex');
      const groups = byBinary.get(hash) ?? [];
      const existing = groups.find((group) =>
        isDeepStrictEqual(group.config.property, config.property),
      );
      if (existing) {
        existing.targets.push(target);
      } else {
        const group = { filename: `${address}.rcfgx`, targets: [target], config };
        groups.push(group);
        byBinary.set(hash, groups);
        receivingCards.push(group);
      }
    } catch (cause) {
      readErrors.push({ target, cause });
    }
  }
  return {
    screen,
    sender,
    receivingCards,
    readFailures: readErrors.map(({ target }) => target),
    readErrors,
    serialNumber,
    version,
    selfloader,
  };
}

function redundancyKeys(redundancy: OscfgController['reduList']): string[] {
  return [
    ...new Set(
      redundancy.map(
        ({ MasterSenderIndex, MasterPortIndex, SlaveSenderIndex, SlavePortIndex }) =>
          `${MasterSenderIndex}/${MasterPortIndex}/${SlaveSenderIndex}/${SlavePortIndex}`,
      ),
    ),
  ].sort();
}

function checkSenderConfig(
  controller: OscfgController,
  screen: ScrConfig,
  sender: OscfgConfig['sender'],
) {
  if (!sender) return;
  const model = NSCardTypeEnum[sender.senderType as keyof typeof NSCardTypeEnum];
  const connected = new Set(
    screen.screens.flatMap((item) => screenCards(item).map((card) => card.sender)),
  );
  if (
    typeof model !== 'number' ||
    [...connected].some((index) => controller.devices[index]?.model !== model)
  )
    throw new TypeError(
      `OSCFG sender model does not match the selected topology: ${sender.senderType}`,
    );
  if (!isDeepStrictEqual(redundancyKeys(controller.reduList), redundancyKeys(sender.redundancy)))
    throw new TypeError('OSCFG topology requires a sender redundancy mapping change');
}

const persistenceRegisters = [
  AddressMapping.ParameterStore2SpiFlashAddr,
  AddressMapping.CoefficientStore2SpiFlashAddr,
  AddressMapping.CoefficientStore2IIcFlashAddr,
  AddressMapping.RecoveryCoefficientStore2SpiFlashAddr,
  AddressMapping.CoefficientInSpiFlashEraseAddr,
  AddressMapping.CoefficientInIIcFlashEraseAddr,
  AddressMapping.BrightDarkLineCoefsInSpiFlashEraseAddr,
  AddressMapping.ScannerSdramToSlaveFlash,
  AddressMapping.SdramToSlave_addr,
  AddressMapping.TempretureCoefficientStore2SpiFlash_addr,
  AddressMapping.SaveScannerFontLibAddr,
];

interface PreparedReceiverGroup extends OscfgReceivingCardGroup {
  chip?: ChipTypeEnum;
}

function prepareReceiver(
  config: ReceivingCardConfig,
): Pick<PreparedReceiverGroup, 'config' | 'chip'> {
  const copy = decodeReceivingCardConfig(config.encode());
  const records = getReceivingCardParameters(copy);
  if (
    !records.some(
      ({ address, data }) =>
        data.length > 0 &&
        address !== AddressMapping.ScanCardFunctionAddr &&
        address !== AddressMapping.RcfgxKillModeAddr,
    )
  )
    throw new TypeError('OSCFG receiving-card configuration has no writable records');
  if (
    records.some(({ address, data }) =>
      persistenceRegisters.some(
        (register) => register >= address && register < address + data.length,
      ),
    )
  )
    throw new TypeError('OSCFG RCCB includes a flash write or erase command');
  // The RCFGX BIN contains the effective register programming. Its parameter table can carry
  // extended or aliased chip IDs that are obscured by the first driver-type register alone.
  const parameterTable = records.findLast(
    ({ address, data }) =>
      address === AddressMappingScanner.Scanner_ParamAddr &&
      data.length === MaxValueInfo.MAX_PARAMETER_TABLE_LEN,
  );
  const chip = parameterTable
    ? readbackChipType(parameterTable.data)
    : copy.property.StandardLedModuleProp?.DriverChipType;
  return { config: copy, chip: chip === ChipTypeEnum.Unknown ? undefined : chip };
}

function selectGroups(
  config: OscfgConfig,
  selection: OscfgRestoreOptions['receivingCards'],
): PreparedReceiverGroup[] {
  if (!selection) return [];
  const all = selection === true;
  const files = new Set(
    all ? undefined : selection.filenames?.map((filename) => filename.toLowerCase()),
  );
  const addresses = new Set(
    all
      ? undefined
      : selection.targets?.map((target) => {
          assertReceivingCardTarget(target);
          return oscfgTargetKey(target);
        }),
  );
  const useFiles = !all && selection.filenames !== undefined;
  const useTargets = !all && selection.targets !== undefined;
  if (!all && !useFiles && !useTargets)
    throw new TypeError('Select receiving-card filenames or addresses, or select all explicitly');
  const selected: PreparedReceiverGroup[] = [];
  const matched = new Set<string>();
  const matchedFiles = new Set<string>();
  for (const group of config.receivingCards) {
    const name = group.filename.toLowerCase();
    if (useFiles && !files.has(name)) continue;
    const targets = group.targets.filter(
      (target) => !useTargets || addresses.has(oscfgTargetKey(target)),
    );
    for (const target of targets) {
      const address = oscfgTargetKey(target);
      if (matched.has(address))
        throw new TypeError(`Duplicate selected OSCFG receiving-card target: ${address}`);
      matched.add(address);
    }
    if (!targets.length) continue;
    if (matchedFiles.has(name))
      throw new TypeError(`Duplicate selected RCFGX group: ${group.filename}`);
    matchedFiles.add(name);
    selected.push({
      ...group,
      ...prepareReceiver(group.config),
      targets: targets.map((target) => ({ ...target })),
    });
  }
  for (const file of files) {
    if (!matchedFiles.has(file))
      throw new TypeError(`No selected receiving-card configuration for ${file}`);
  }
  for (const address of addresses) {
    if (!matched.has(address))
      throw new TypeError(`No selected receiving-card configuration for ${address}`);
  }
  if (all && config.readFailures.length)
    throw new TypeError(
      'OSCFG contains receiving-card read failures. Select the available groups or targets explicitly.',
    );
  if (!selected.length)
    throw new TypeError('OSCFG contains no selected receiving-card configurations');
  return selected;
}

interface RestoreSelection {
  screen?: ScrConfig;
  sender?: OscfgConfig['sender'];
  groups: PreparedReceiverGroup[];
  persistTopology: boolean;
  persistReceivingCards: boolean;
}

interface PreparedRestore extends RestoreSelection {
  topology?: PreparedTopology;
  writeTopology?: () => Promise<void>;
}

function selectRestore(config: OscfgConfig, options: OscfgRestoreOptions): RestoreSelection {
  if (options.sender) throw new TypeError('OSCFG sender redundancy restore is unsupported');
  if (!options.topology && !options.receivingCards)
    throw new TypeError('Select an OSCFG section to restore');
  if (
    (options.persist?.topology && !options.topology) ||
    (options.persist?.receivingCards && !options.receivingCards)
  )
    throw new TypeError('Select a section before requesting persistence');
  if (options.topology && !config.screen) throw new TypeError('OSCFG has no screen topology');
  const screen = options.topology ? cloneConfigValue(config.screen) : undefined;
  const sender = screen &&
    config.sender && {
      ...config.sender,
      redundancy: config.sender.redundancy.map((pair) => ({ ...pair })),
    };
  return {
    screen,
    sender,
    groups: selectGroups(config, options.receivingCards),
    persistTopology: options.persist?.topology === true,
    persistReceivingCards: options.persist?.receivingCards === true,
  };
}

async function checkReceivingCard(
  session: SessionAPI,
  target: ReceivingCardTarget,
  chip?: ChipTypeEnum,
): Promise<void> {
  const { sender, port, receivingCard } = target;
  const address = oscfgTargetKey(target);
  const request = createGetScanerFunctionTable(sender, port, receivingCard);
  request.timeout = CommandTimeOut.SENDER_READSCANNERINFO_TIMEOUT;
  const result = await session.connection.send(request);
  if (result.data.length !== AddressMapping.ScannerFunctionTableOccupancy)
    throw new TypeError(`Invalid receiving-card capability reply at ${address}`);
  // HardwareFunctionManager.dll — ScannerFunctionListInfo.GetScanBdFunctionInfoFromBytes.
  if ((result.data[14] & 16) !== 0) throw new TypeError(`NCP-only receiving card: ${address}`);
  if (chip === undefined) return;

  const driver = createReadOnePackageSBParameters(sender, port, receivingCard);
  driver.timeout = CommandTimeOut.SENDER_READSCANNERINFO_TIMEOUT;
  const live = readbackChipType((await session.connection.send(driver)).data);
  if (live !== chip)
    throw new TypeError(
      `Receiving-card driver mismatch at ${address}: expected ${ChipTypeEnum[chip]}, received ${live === undefined ? 'unknown' : ChipTypeEnum[live]}`,
    );
}

async function prepareRestore(
  controller: OscfgController,
  selection: RestoreSelection,
): Promise<PreparedRestore> {
  const { screen, sender, groups } = selection;
  if (selection.persistTopology && !controller.prepareTopologyPersistence)
    throw new TypeError(
      'OSCFG topology persistence requires a controller with software-space preflight',
    );
  if (screen) checkSenderConfig(controller, screen, sender);
  for (const { targets } of groups) {
    for (const target of targets) assertConnectedTarget(controller.devices, target);
  }
  const topology =
    screen &&
    (await prepareLiveTopology(
      controller.session,
      screen,
      controller.devices,
      normalizedRedundancy(controller.reduList),
    ));
  for (const { targets, chip } of groups) {
    for (const target of targets) {
      // eslint-disable-next-line no-await-in-loop
      await checkReceivingCard(controller.session, target, chip);
    }
  }
  const writeTopology =
    selection.persistTopology && screen
      ? await controller.prepareTopologyPersistence!(screen)
      : undefined;
  return { ...selection, topology, writeTopology };
}

/**
 * Check selected archive sections, controller model, address map, and selected physical cards.
 * When identifiable, the archive's driver chip must match the card. Returns exact intended
 * write targets using read-only hardware requests.
 */
export async function preflightOscfgRestore(
  controller: OscfgController,
  config: OscfgConfig,
  options: OscfgRestoreOptions,
): Promise<OscfgRestorePlan> {
  const selection = selectRestore(config, options);
  return access(controller, async (scoped) => {
    const { topology, groups, persistTopology, persistReceivingCards } = await prepareRestore(
      scoped,
      selection,
    );
    return {
      topology: Boolean(topology),
      receivingCards: groups.map(({ filename, targets }) => ({ filename, targets })),
      persistTopology,
      persistReceivingCards,
    };
  });
}

/**
 * Preflight and apply the chosen receiving cards and topology. Writes wait for acknowledgement.
 * A device error stops the operation and earlier writes can already be active. A persistence
 * option is explicit and runs only after every selected active write has succeeded.
 * @see Nova.LCT.GigabitSystem.LEDScreenConfig.dll — UCScanBoardPingBoss.btnSaveToHW_Click and SaveToHW2
 */
export async function restoreOscfg(
  controller: OscfgController,
  config: OscfgConfig,
  options: OscfgRestoreOptions,
): Promise<void> {
  const selection = selectRestore(config, options);
  return access(controller, async (scoped) => {
    const plan = await prepareRestore(scoped, selection);
    await applyRestore(scoped, plan);
  });
}

async function applyRestore(controller: OscfgController, plan: PreparedRestore): Promise<void> {
  for (const group of plan.groups) {
    for (const target of group.targets) {
      // eslint-disable-next-line no-await-in-loop
      await applyReceivingCardConfig(controller.session, target, group.config);
    }
  }
  if (plan.topology && plan.screen) {
    await applyPreparedTopology(controller.session, plan.topology);
    controller.onTopologyApplied?.(plan.screen);
  }
  if (plan.writeTopology) await plan.writeTopology();
  if (plan.persistReceivingCards) {
    for (const target of plan.groups.flatMap(({ targets }) => targets)) {
      // eslint-disable-next-line no-await-in-loop
      await persistReceivingCardConfig(controller.session, target);
    }
  }
}
