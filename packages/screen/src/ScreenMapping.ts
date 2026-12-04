// cspell:ignore Scaner SIMPLYCOMMAND
import CommandTimeOut from '@novastar/native/CommandTimeOut';
import SystemAddress from '@novastar/native/SystemAddress';
import createWriteScanerMapping from '@novastar/native/api/WriteScanerMapping';

import type { SessionAPI } from './Session';

/**
 * Enable or disable cabinet Mapping on the whole controller connection. Each supporting
 * receiver displays its Ethernet port and its position in that port's chain. This command
 * works before topology discovery and does not change the cabinet layout or save to flash.
 * @param session Open controller connection.
 * @param enabled True to show the labels, false to return to the regular display.
 * @returns Resolves on command acknowledgement. A timeout or negative acknowledgement rejects.
 * @see Nova.LCT.GigabitSystem.LEDConfigAccessor.dll — ScreenMappingAccessor.SetMapping
 * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.WriteScanerMapping
 */
export async function setMapping(session: SessionAPI, enabled: boolean): Promise<void> {
  if (typeof enabled !== 'boolean') throw new TypeError('Mapping enabled must be a boolean');
  // SetMapping uses wildcard addresses but explicitly requests a reply.
  const request = createWriteScanerMapping(
    SystemAddress.SENDER_BROADCAST_ADDRESS,
    SystemAddress.PORT_BROADCAST_ADDRESS,
    SystemAddress.SCANBOARD_BROADCAST_ADDRESS,
    false,
    enabled,
  );
  request.timeout = CommandTimeOut.SENDER_SIMPLYCOMMAND_TIMEOUT;
  await session.connection.send(request);
}
