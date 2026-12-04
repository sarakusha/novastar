import SystemAddress from '@novastar/native/SystemAddress';

/** Zero-based sender, output port and receiving-card indices for a single physical card. */
export interface ReceivingCardTarget {
  sender: number;
  port: number;
  receivingCard: number;
}

/** Reject out-of-range and wildcard addresses before contacting the controller. */
export const assertReceivingCardTarget = (target: ReceivingCardTarget): void => {
  const check = (name: keyof ReceivingCardTarget, broadcast: number): void => {
    const value = target[name];
    if (!Number.isInteger(value) || value < 0 || value >= broadcast) {
      throw new RangeError(`Invalid ${name}: ${value}`);
    }
  };
  check('sender', SystemAddress.SENDER_BROADCAST_ADDRESS);
  check('port', SystemAddress.PORT_BROADCAST_ADDRESS);
  check('receivingCard', SystemAddress.SCANBOARD_BROADCAST_ADDRESS);
};
