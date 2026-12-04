import type { Duplex } from 'node:stream';

import codec = require('@novastar/codec');
import screen = require('@novastar/screen');

declare const connection: codec.Connection<Duplex>;

const session: screen.SessionAPI = new screen.ScreenConfigurator(connection).session;
const configurator = new screen.ScreenConfigurator(new codec.Session(connection));
const read: Promise<number> = session.ReadIsHasDVI(0);
const tryRead: Promise<codec.Packet | null> = configurator.session.tryReadIsHasDVI(0);

// @ts-expect-error This native method is outside the subset selected by screen.
session.ReadMGCoefData(0, 0, 0);

const target: screen.ReceivingCardTarget = { sender: 0, port: 1, receivingCard: 2 };
const config = screen.loadReceivingCardConfig('receiver.rcfgx');
const applied: Promise<void> = configurator.applyReceivingCardConfig(target, config);
const direct: Promise<void> = screen.applyReceivingCardConfig(session, target, config);
const topology: Buffer = screen.encodeScreenConfig(screen.loadScreenConfig('screen.scr'));
