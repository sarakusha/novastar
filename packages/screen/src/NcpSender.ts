import { delay, DeviceType, ErrorType, Request, ResponseError } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import SystemAddress from '@novastar/native/SystemAddress';

import type { NcpCabinetConfig } from './NcpConfig';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

export interface NcpTarget extends ReceivingCardTarget {}

export interface NcpSendProgress {
  completed: number;
  total: number;
  completedBytes: number;
  totalBytes: number;
  address: number;
  name?: string;
}

export interface NcpSendOptions {
  allReceivingCards?: boolean;
  readinessTargets?: readonly NcpTarget[];
  onProgress?: (progress: NcpSendProgress) => void;
}

/**
 * NcpManager.dll — NCPFileHelper.CheckScannerBusy_2 reads 16 bytes starting at the global
 * brightness register. It tests the acknowledgement and ignores the brightness data.
 */
const readinessProbe = { address: AddressMapping.GlobalBrightnessAddr, length: 16 } as const;
const pollingRetryDelay = 200;
const pollingWaitFlag = 0x8000;
const pollingCompletionDelay = 1000;

const waitForReceivingCard = async (
  session: SessionAPI,
  target: NcpTarget,
  timeout: number,
): Promise<void> => {
  const deadline = Date.now() + timeout + 10_000;
  while (true) {
    const request = new Request(readinessProbe.length, 'NCP:poll');
    request.address = readinessProbe.address;
    request.deviceType = DeviceType.ReceivingCard;
    request.destination = target.sender;
    request.port = target.port;
    request.rcvIndex = target.receivingCard;
    request.timeout = 5_000;
    // NovaLCT treats an ACK=0 reply as an idle card and ACK=1 as still busy.
    // eslint-disable-next-line no-await-in-loop
    const response = await session.connection.trySend(request);
    if (response?.ack === ErrorType.Succeeded) return;
    if (response && response.ack !== ErrorType.Timeout) {
      throw new ResponseError(response, request.tag);
    }
    if (Date.now() >= deadline) throw new Error('Receiving card did not become ready');
    // eslint-disable-next-line no-await-in-loop
    await delay(pollingRetryDelay);
  }
};

const getPollingCompletionDelay = (encodedDelay: number): number =>
  pollingCompletionDelay + (encodedDelay & (pollingWaitFlag - 1));

const snapshotTarget = ({ sender, port, receivingCard }: NcpTarget): NcpTarget => {
  const snapshot = { sender, port, receivingCard };
  assertReceivingCardTarget(snapshot);
  return snapshot;
};

/**
 * Send one decoded NCP cabinet configuration. The target is used for addressed writes and as the
 * default readiness-polling address; `allReceivingCards` switches parameter writes to broadcast.
 * The write scope, polling addresses and progress callback are fixed before the first write.
 * Firmware and multi-mode files embedded in the NCP are intentionally not flashed.
 */
export const sendNcpCabinetConfig = async (
  session: SessionAPI,
  cabinet: NcpCabinetConfig,
  target: NcpTarget,
  options: NcpSendOptions = {},
): Promise<void> => {
  const addressed = snapshotTarget(target);
  const { allReceivingCards, onProgress, readinessTargets: probes } = options;
  const readinessTargets = probes ? Array.from(probes, snapshotTarget) : [addressed];
  const writeTarget = allReceivingCards
    ? {
        sender: SystemAddress.SENDER_BROADCAST_ADDRESS,
        port: SystemAddress.PORT_BROADCAST_ADDRESS,
        receivingCard: SystemAddress.SCANBOARD_BROADCAST_ADDRESS,
      }
    : addressed;
  const { parameters } = cabinet;
  const totalBytes = parameters.reduce((sum, parameter) => sum + parameter.data.length, 0);
  let completedBytes = 0;
  for (let index = 0; index < parameters.length; index += 1) {
    const parameter = parameters[index];
    const request = new Request(parameter.data, parameter.name ?? 'NCP');
    request.address = parameter.address;
    request.deviceType = DeviceType.ReceivingCard;
    request.destination = writeTarget.sender;
    request.port = writeTarget.port;
    request.rcvIndex = writeTarget.receivingCard;
    const chunks = Request.makeChunks(request, session.connection.maxLength);
    for (let chunkIndex = 0; chunkIndex < chunks.length; chunkIndex += 1) {
      const chunk = chunks[chunkIndex];
      // eslint-disable-next-line no-await-in-loop
      await session.connection.send(chunk);
      completedBytes += chunk.length;
      onProgress?.({
        completed: index + (chunkIndex === chunks.length - 1 ? 1 : 0),
        total: parameters.length,
        completedBytes,
        totalBytes,
        address: chunk.address,
        name: parameter.name,
      });
    }
    // NovaLCT waits before polling. Some commands need several seconds before
    // the receiving card starts responding to readiness requests.
    // eslint-disable-next-line no-await-in-loop
    if (parameter.delay > 0) await delay(parameter.delay);
    if (parameter.pollingTime > 0) {
      for (const readinessTarget of readinessTargets) {
        // eslint-disable-next-line no-await-in-loop
        await waitForReceivingCard(session, readinessTarget, parameter.pollingTime);
      }
      // eslint-disable-next-line no-await-in-loop
      await delay(getPollingCompletionDelay(parameter.pollingWaitTime));
    }
  }
};
