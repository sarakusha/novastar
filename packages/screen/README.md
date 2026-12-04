# @novastar/screen

<!-- cspell:ignore Configurator RCCB reseiving -->

Go to [API](https://sarakusha.github.io/novastar/modules/_novastar_screen.html) documentation.

## Installation:

Using npm:

```bash
$ npm install --save @novastar/screen@latest
```

or yarn:

```bash
$ yarn add @novastar/screen@next
```

## NovaLCT configuration files

`@novastar/screen` can inspect and decode current NovaLCT cabinet (`.ncp`)
packages. Use `loadNcpConfigInfo` for metadata only, or `loadNcpConfig` to
extract the available cabinets, original RCCB binaries and register-write sequences:

```ts
import {
  getNcpDataGroupMapping,
  loadNcpConfig,
  loadNcpConfigInfo,
  reorderNcpDataGroupBlocks,
  saveNcpDataGroupOrder,
  sendNcpCabinetConfig,
} from '@novastar/screen';

const ncp = loadNcpConfigInfo('cabinet.ncp');
const decoded = await loadNcpConfig('cabinet.ncp');
console.log(decoded.cabinets[0].binary); // device-local Taurus ScreenService input
console.log(decoded.cabinets[0].firmware?.info); // model, package version and MCU/FPGA files
console.log(getNcpDataGroupMapping(decoded.cabinets[0])); // physical-to-logical DATA routing
const reordered = reorderNcpDataGroupBlocks(decoded.cabinets[0], [1, 0]);
await saveNcpDataGroupOrder('cabinet.ncp', 'cabinet-reordered.ncp', 0, [1, 0]);
await sendNcpCabinetConfig(
  session,
  reordered,
  {
    sender: 0,
    port: 0,
    receivingCard: 0,
  },
  {
    allReceivingCards: true,
    readinessTargets: [
      { sender: 0, port: 0, receivingCard: 0 },
      { sender: 0, port: 1, receivingCard: 0 },
    ],
  },
);
```

`getNcpDataGroupMapping` reports the assigned physical DATA ranges and their logical groups.
`reorderNcpDataGroupBlocks` accepts a complete permutation of equal-size consecutive blocks. Each
order item selects the physical DATA block assigned to that screen position. It updates the linked
coordinate columns in the irregular-cabinet point table (`0x04000000`) and returns a send-ready
cabinet copy without changing the decoded NCP or its embedded RCCB binary.
`saveNcpDataGroupOrder` writes a separately encrypted NCP, updates the selected cabinet RCCB binary
and its CRC, and retains the other package files. The source NCP is never overwritten by this API.

NovaLCT screen topology (`.scr`) files can be decoded separately. They describe the screens,
receiving-card regions, sender ports, connection order and offsets, but do not contain the cabinet
scan configuration from an NCP:

```ts
import { loadScreenConfig } from '@novastar/screen';

const topology = loadScreenConfig('screen.scr');
console.log(topology.screens);
```

`sendNcpCabinetConfig` requires an explicit receiving-card address for readiness polling. By default
it writes only to that address. Set `allReceivingCards` to reproduce NovaLCT's **All Rv Cards** mode:
parameter writes use the broadcast address, while readiness polling still uses the explicit card.
Pass `readinessTargets` to verify every known receiving card after commands that require polling.
The connection should use 512-byte request chunks to match NovaLCT. The sender honors the command
delays and receiving-card readiness polling encoded in the RCCB; these waits are required for
configurations that contain large mapping tables. Progress callbacks include both parameter and
byte counts and fire after every transport chunk.

It does not flash firmware or multi-mode files embedded in an NCP. When
firmware is present, `decodeNcpConfig` validates its receiving-card model ID and listed files and
exposes both the original ZIP data and parsed metadata as `cabinet.firmware`. Applying that archive
to hardware remains the transport client's responsibility.

## Usage

`ScreenConfigurator` is a named export. Loading it registers the screen methods
on sessions created by `@novastar/codec`, `@novastar/net`, and `@novastar/serial`.
In CommonJS, use `const { ScreenConfigurator } = require('@novastar/screen')`.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { findNetDevices, net } from '@novastar/net';

async function main() {
  const [address] = await findNetDevices();
  if (!address) return;
  const session = net.open(address);

  const ctrl = new ScreenConfigurator(session);
  await ctrl.reload();
  // Get input DVI signal status
  const hasDVISignalIn = await ctrl.ReadHasDVISignalIn();
  // Request the brightness of the first receiving card on the screen.
  const firstCardBrightness = await ctrl.ReadFirstBrightness();
  for await (const brightness of ctrl.ReadBrightness()) {
    // Read the brightness of each receiving card on the screen.
  }
  // Write the specified brightness value to all receiving cards.
  await ctrl.WriteBrightness(80);
}
```

For a serial connection, pass the session returned by `serial.open` to the configurator.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { findSendingCards, serial } from '@novastar/serial';

const [port] = await findSendingCards();
if (port) {
  const session = await serial.open({ path: port.path, baudRate: 115200 });
  const ctrl = new ScreenConfigurator(session);
  await ctrl.reload();
}
```

When using the session directly, load the registration code once in your entry
point. TypeScript erases `import type` from the emitted JavaScript.

```ts
import '@novastar/screen';
import type { SessionAPI } from '@novastar/screen';
import { net } from '@novastar/net';

const session: SessionAPI = net.open('192.168.1.40');
const gamma = await session.ReadGamma(0, 0, 0);
```
