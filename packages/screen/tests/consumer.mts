import type { Duplex } from 'node:stream';

import { Connection, Session, type Packet } from '@novastar/codec';
import { ScreenConfigurator, type SessionAPI } from '@novastar/screen';

declare const connection: Connection<Duplex>;

const session: SessionAPI = new ScreenConfigurator(connection).session;
const configurator = new ScreenConfigurator(new Session(connection));
const read: Promise<number> = session.ReadIsHasDVI(0);
const tryRead: Promise<Packet | null> = configurator.session.tryReadIsHasDVI(0);

// @ts-expect-error This native method is outside the subset selected by screen.
session.ReadMGCoefData(0, 0, 0);
