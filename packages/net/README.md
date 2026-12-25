# @novastar/net

Net binding for [@novastar/codec](https://www.npmjs.com/package/@novastar/codec).

Go to [API](https://sarakusha.github.io/novastar/modules/_novastar_net.html) documentation.

## Installation

Using npm:

```bash
npm install --save @novastar/net@next
```

or yarn:

```bash
yarn add @novastar/net@next
```

## Usage

```ts
import { findNetDevices, net } from '@novastar/net';

const [address] = await findNetDevices();
if (address) {
  session = net.open(address);
}

const writeReq = new Request([255]);
writeReq.deviceType = DeviceType.ReceivingCard;
writeReq.address = 0x02000001;
await session.connection.send(writeReq);

// Close all network sessions, including connections in progress and pending retries
net.release();
```

## Request ordering

Independent TCP requests can overlap by default. To run one complete request
at a time on a controller, choose serial ordering when opening its session.

```ts
const session = net.open('192.0.2.10', { serial: true });
// Both send and trySend wait for the preceding operation on this connection.
console.log(session.connection.isSerial); // true
```

Reopening the same address without options returns the current session.
Automatic reconnects preserve its mode. A conflicting explicit option throws.
Call `net.close(address)` before opening that address in another mode.
For multi-step operations, await and check each response before issuing the
next command. A queue continues after a failed step.

For example, given two ordinary requests that require replies, create the
second send only after the first succeeds. This works in either TCP mode.

```ts
const { connection } = session;
await connection.send(firstBlock);
await connection.send(secondBlock);
```

If the first call times out or receives a negative acknowledgement, it throws
and the second block is never submitted. With `trySend`, check for `null` and
inspect `reply.ack` yourself. A write with `broadcast: true` only waits for
transport completion. Keep the controller reserved for the whole operation
when other callers must stay out between steps.

### Comparison with NovaLCT 5.9.4

The closest match to the NovaLCT communication loop is `serial: true`.
On a given connection the loop waits for an expected reply before sending
the next request. With no reply expected it proceeds without a fixed 50 ms
pause. See `Nova.IO.Port.NotExclusiveCommProcessorBase.dll`,
`NotExclusiveCommProcessorBase.commThreadFunSendRequest` and `WaitDataLength`.
Group addressing is independent of that choice. NovaLCT requests a reply for
overall brightness in `Nova.LCT.GigabitSystem.DisplayAdjustment.dll`,
`UC_MannualAdjust.SendBrightnessData`.

<!-- cspell:ignore Mannual GMIB -->

GMIB keeps the default parallel TCP mode for smooth brightness changes.
It can send the next value while previous acknowledgements are pending.
Each reply is still checked against its own request.
