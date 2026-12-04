import createReadCoefficientSource from '@novastar/native/api/ReadCoefficientSource';
import { CoefficientSourceTypeEnum } from '@novastar/native/CoefficientSourceType';

import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

/** Configured coefficient source reported by a receiving card, with the original unsigned byte. */
export type CalibrationSource =
  | {
      readonly source: 'receiving-card-flash';
      readonly raw: CoefficientSourceTypeEnum.ScanBoardFlash;
    }
  | { readonly source: 'module-flash'; readonly raw: CoefficientSourceTypeEnum.ModuleFlash }
  | { readonly source: 'unknown'; readonly raw: number };

/**
 * Read the configured coefficient source from one card at the given zero-based sender,
 * port and receiving-card indices. This read-only request returns the source selector,
 * independently of coefficient data, correction mode, and which coefficients are in use.
 * The firmware's unknown value and unrecognized bytes both return `source: 'unknown'`.
 * Invalid targets, transport failures, and replies with a length other than one byte reject.
 *
 * @see TGProtocolParser.ReadCoefficientSource and ParseCoefficientSource in
 * [Nova.Equipment.Protocol.TGProtocol.dll](https://github.com/sarakusha/novastar/blob/main/packages/native/dll/Nova.Equipment.Protocol.TGProtocol.dll)
 */
export async function readCalibrationSource(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<CalibrationSource> {
  const { sender, port, receivingCard } = target;
  assertReceivingCardTarget({ sender, port, receivingCard });
  const request = createReadCoefficientSource(sender, port, receivingCard);
  const { data } = await session.connection.send(request);
  if (data.length !== request.length) {
    throw new Error(
      `Invalid calibration source reply length: expected ${request.length}, received ${data.length}`,
    );
  }
  const raw = data.readUInt8(0);
  if (raw === CoefficientSourceTypeEnum.ScanBoardFlash)
    return { source: 'receiving-card-flash', raw };
  if (raw === CoefficientSourceTypeEnum.ModuleFlash) return { source: 'module-flash', raw };
  return { source: 'unknown', raw };
}
