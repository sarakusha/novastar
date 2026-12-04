// cspell:ignore ScanBoradParamAccessor
import { delay, type Request } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import createSetRcfgxKillMode from '@novastar/native/api/SetRcfgxKillMode';
import createWriteCorrectionDataToScan from '@novastar/native/api/WriteCorrectionDataToScan';

import { getReceivingCardParameters, type ReceivingCardConfig } from './ReceivingCardConfig';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

/**
 * Apply the original RCCB records to one explicitly addressed card using the regular
 * NovaLCT RCFGX BIN transfer. Wait for each write acknowledgement and its recorded delay. A failed
 * write rejects the promise and stops the transfer. Earlier writes may already be active.
 * The file determines its own register writes. The sender adds no flash-save operation.
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — HWConfigAccessor.Accessors.ScanBoradParamAccessor.SendConfigArray
 * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetRcfgxKillMode and WriteCorrectionDataToScan
 */
export const applyReceivingCardConfig = async (
  session: SessionAPI,
  target: ReceivingCardTarget,
  config: ReceivingCardConfig,
): Promise<void> => {
  assertReceivingCardTarget(target);
  const { sender, port, receivingCard } = target;
  const records = getReceivingCardParameters(config).filter(
    ({ address, data }) =>
      data.length > 0 &&
      address !== AddressMapping.ScanCardFunctionAddr &&
      address !== AddressMapping.RcfgxKillModeAddr,
  );
  if (records.length === 0) throw new Error('Receiving-card configuration has no writable records');

  const send = async (request: Request): Promise<void> => {
    request.timeout = 10_000;
    await session.connection.send(request);
  };
  const writeRegister = (address: number, data: Buffer): Promise<void> =>
    send(
      createWriteCorrectionDataToScan(
        sender,
        port,
        receivingCard,
        false,
        data,
        data.length,
        address,
      ),
    );

  await send(
    createSetRcfgxKillMode(sender, port, receivingCard, false, AddressMapping.RcfgxKillModeValue),
  );
  await delay(100);
  // The RCFGX BIN path observes the record delay. Its NCP counterpart also uses polling fields.
  for (const record of records) {
    // eslint-disable-next-line no-await-in-loop
    await writeRegister(record.address, record.data);
    // eslint-disable-next-line no-await-in-loop
    if (record.delay > 0) await delay(record.delay);
  }
  if (
    !records.some(
      ({ address }) => address === AddressMapping.Scanner_CloseThermalCompensationSwitchAddr,
    )
  ) {
    await writeRegister(
      AddressMapping.Scanner_CloseThermalCompensationSwitchAddr,
      Buffer.from([AddressMapping.Scanner_CloseThermalCompensationSwitchValue]),
    );
  }
};
