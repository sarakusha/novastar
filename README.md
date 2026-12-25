# novastar.js

This JavaScript library (written in TypeScript) is an attempt, using reverse engineering,
to write an API wrapper for working with [NovaStar](https://www.novastar.tech) devices.
Compatible with Windows, Linux and macOS.

This monorepo consists of the following packages:

- [@novastar/codec](https://github.com/sarakusha/novastar/blob/main/packages/codec/README.md) - core API for communication with devices using *NovaStar* protocol
- [@novastar/serial](https://github.com/sarakusha/novastar/blob/main/packages/serial/README.md) - binding to a serial interface
- [@novastar/usb](packages/usb/README.md) - native USB binding for controllers such as the MCTRL660 Pro
- [@novastar/net](https://github.com/sarakusha/novastar/blob/main/packages/net/README.md) - binding to a network interface
- [@novastar/taurus](https://github.com/sarakusha/novastar/blob/main/packages/taurus/README.md) - high-level management API for Taurus multimedia players
- [@novastar/native](https://github.com/sarakusha/novastar/blob/main/packages/native/README.md) - structures and APIs in typescript automatically generated from decompiled *NovaStar* .NET libraries
- [@novastar/screen](https://github.com/sarakusha/novastar/blob/main/packages/screen/README.md) - screen configuration, topology, receiving-card management and diagnostics

## TCP request ordering

Independent TCP commands can overlap by default. You can still send dependent
commands in sequence on the same connection. For example, the NCP writer waits
for each chunk's acknowledgement and stops on failure. To enforce one request
at a time for every caller on a connection, use
[`net.open(address, { serial: true })`](packages/net/README.md#request-ordering).
Serial ports and native USB already run one operation at a time.

## Discover local controllers

Use [@novastar/usb](packages/usb/README.md) for native USB and
[@novastar/serial](packages/serial/README.md) for COM ports and USB bridges.
On a dedicated controller host, both scans can run together.

```ts
import { discoverSerialDevices } from '@novastar/serial';
import { discoverUsbDevices } from '@novastar/usb';

const [usb, serial] = await Promise.all([discoverUsbDevices(), discoverSerialDevices()]);
for (const { path, model } of [...usb, ...serial]) console.log(path, model.toString(16));
```

Each scan reads sender 0 and releases its temporary handles. The serial scan
opens all OS serial ports by default. Use its `filter` option to exclude
unrelated equipment. For passive enumeration use `findUsbDevices()` and
`listSerialPorts()`.

## What's new in v3.0

- [Read, apply and save SCR screen layouts](packages/screen/README.md#read-apply-and-save-an-entire-screen-layout), with separate active geometry and stored topology operations.
- [Read and write NovaLCT configuration files](packages/screen/README.md#novalct-configuration-files) (SCR, SCFG and RCFGX).
- [Back up and restore selected configuration sections (OSCFG)](packages/screen/OSCFG.md).
- [Read receiving-card configurations](packages/screen/README.md#read-one-receiving-card-and-save-its-rcfgx), [verify them](packages/screen/VERIFY-RCFGX.md) and [apply supported edits](packages/screen/EDIT-RCFGX.md).
- [Diagnose senders and receiving cards](packages/screen/DIAGNOSTICS.md), [restore module calibration](packages/screen/CALIBRATION.md) and [show cabinet mapping labels](packages/screen/README.md#show-cabinet-numbers-during-installation).

See the [screen API reference](packages/screen/README.md#screenconfigurator-reference) and [changelog](packages/screen/CHANGELOG.md#300) for details. The SCR decoder now returns an array for `ScrConfig.dviExtends` when DVI extensions are present.

## Wireshark Lua/Dissector ![Logo](https://www.wireshark.org/assets/icons/wireshark-fin.png)

Using Dissector (`./wireshark/novastar.lua`) you can independently examine the novastar exchange protocol using the [Wireshark](https://www.wireshark.org) network protocol analyzer. It will add a new protocol `novastar`, which you can use as a filter and analyze the packet content. I recommend changing the default profile to classic or "no reassembly" to avoid conflicts with current protocols.

Create an ```init.lua``` file in wireshark plugins folder or add the following line to an existing one:

```lua
dofile("/full_path_to/wireshark/novastar.lua")
```

`addressMapping.lua` must be located in the same folder as `novastar.lua`.

**Port Configuration:**
By default, the dissector is bound to TCP ports `5200`, `5201`, and `5203`. If you need to analyze traffic on different ports, you can easily add or remove them by editing the `NOVASTAR_PORTS` list at the beginning of the `novastar.lua` file:

```lua
local NOVASTAR_PORTS = {
    5200,
    5201,
    5203,
    -- Add custom ports here
}
```

On Windows the personal plugin folder is ```%APPDATA%\Wireshark\plugins```.

On Unix-like systems the personal plugin folder is ```~/.local/lib/wireshark/plugins```
![Wireshark](https://github.com/sarakusha/novastar/blob/main/wireshark/Dissector.png)
