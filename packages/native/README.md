# @novastar/native

Structures and APIs in typescript automatically generated from decompiled *NovaStar* .NET libraries.

Go to [API](https://sarakusha.github.io/novastar/modules/_novastar_native.html) documentation.

## Installation

Using npm:

```bash
npm install --save @novastar/native@next
```

or yarn:

```bash
yarn add @novastar/native@next
```

## Usage

Since the native API contains more than 1000 methods, not all of which you will use,
you can include the methods you need. To do this, create a file `api.ts` and import
the functionality you need.

// api.ts

```ts
import '@novastar/native/api/ReadDviMode';
import '@novastar/native/api/ReadDviSelect';
import '@novastar/native/api/ReadGlobalBrightness';
import '@novastar/native/api/ReadIsHasDVI';
import '@novastar/native/api/ReadAllBrightnessInfo';
import '@novastar/native/api/ReadSelfTestMode';
import '@novastar/native/api/SetGlobalBrightness';
import '@novastar/native/api/SetSelfTestMode';
import '@novastar/native/api/SetGamma';
import '@novastar/native/api/ReadGamma';
import '@novastar/native/api/ReadScanner_McuProgramRemarks';
import '@novastar/native/api/ReadScanner_FPGAProgramRemarks';
```

Each import adds new methods to the `Session` class and extends `API` interface.
If you import the file `MethodName`, then the async methods `MethodName` and `tryMethodName` will be added.
The first method for reading the value will return a promise with a non-negative number if the response has
a buffer size of 1, 2, or 4 bytes and a promise with a buffer otherwise. If the response is not received,
or the status of the response contains an error, an exception will be rejected.
The second method, which starts with `try`, will return the answer, or `null` if there is none.
In this case, don't forget to check the status `res.ack` of the response .

Then create a `Session.ts` file that will export the resulting type containing all of your selected methods.

// Session.ts

```ts
import { API, Session } from '@novastar/codec';

import './api';

export type SessionAPI = API & Session;

export type { API };
```

Now you can use the resulting type:

```ts
import { net } from '@novastar/net';
import { SessionAPI } from './Session';
import './api';

const session: SessionAPI = net.open('192.168.1.40');
await session.SetGamma(0, 0, 0, false, 2.6);
```

Structs and enumerations are also best imported via direct paths.

Enum types end with `Enum` in their names.
Each file contains, in addition to the type, a codec that can be used to validate
and convert input data. See [io-ts](https://www.npmjs.com/package/io-ts) for details.

`ChipType.decode` accepts a numeric driver ID, an enum name from older XML, or the
`ChipCode` object written by NovaLCT 5.9.4. The decoded value is a numeric
`ChipTypeEnum`. To serialize the 5.9.4 class, use `encodeChipTypeXml`. The generator
takes extended IDs and cabinet-tool flags from the [5.9.4 driver catalog](dll/ChipUsed.config).
Legacy IDs retain their published names. For the extended variants with colliding catalog
names, use `ChipTypeEnum.MBI5864` (268), `ChipTypeEnum.TL3102UD` (263) and
`ChipTypeEnum.RT5967` (260).

```ts
import { ChipTypeEnum, encodeChipTypeXml } from '@novastar/native/ChipType';

const driver = encodeChipTypeXml(ChipTypeEnum.Chip_ICND3150S);
// { ChipCode: 419, IsCabinetToolChip: true }
```

When decoding `ScanBoardProperty.ChipPropey`, the `@_xsi:type` attribute selects
the chip codec. A missing attribute or the explicit base-class name selects the
base codec. An unknown name produces a decoding error. After decoding, testing
`chip['@_xsi:type']` narrows the TypeScript type to the selected model.
For example, `Chip2200ExtendProperty.RegisterList` decodes to a `Uint8Array`
and encodes to a base64 string. The generated `Chip2200ExtendPropertyEncoded`
type describes the encoded form.

`LEDModuleProperty` and `LEDModulePropertyThin` decode the actual lengths of
`PointTableData` and `ChannelData`. The C# field initializers supply defaults for a
new module. A loaded module can contain shorter tables. Base64 encoding also supports
large register tables, including the point map captured from an irregular cabinet.
[Original receiving-card models](dll/Nova.LCT.GigabitSystem.DataClass.dll)

The full code can be viewed at the [link](https://github.com/sarakusha/novastar/blob/main/packages/screen/src/configs.ts)

```ts
import * as t from 'io-ts';
import { XMLParser, type X2jOptions } from 'fast-xml-parser';
import { isLeft } from 'fp-ts/lib/Either.js';
import { PathReporter } from 'io-ts/lib/PathReporter.js';
import fs from 'fs';

import { SystemParameterConfig } from '@novastar/native/SystemParameterConfig';

const options: X2jOptions = {
  ignoreAttributes: false,
  parseTagValue: false,
};

const parser = new XMLParser(options);

/**
  Create a wrapper for the parser
*/
const makeCfgParser =
  <C extends t.Mixed>(codec: C) =>
  (data: Buffer): t.TypeOf<C> => {
    const cfg = parser.parse(data);
    const { decode } = t.exact(t.type({ [codec.name]: codec }));
    const res = decode(cfg);
    if (isLeft(res)) {
      throw new TypeError(PathReporter.report(res)[0]);
    }
    return res.right[codec.name];
  };

const systemParameterParser = makeCfgParser(SystemParameterConfig);

/**
 * *.scfg
 * @param pathname
 */
export const loadSystemConfig = (pathname: string): SystemParameterConfig => {
  const data = fs.readFileSync(pathname);
  return systemParameterParser(data);
};

```

## Troubleshooting

The generator reports unsupported methods during conversion. Search the decompiled
assembly for the exact method name to check a packet's address, data and overload.
The published factories retain NovaLCT's original spellings. The screen package
documents which requests it sends for each configuration operation and identifies the
corresponding NovaLCT assemblies and methods. [Screen configuration reference](../screen/README.md)

## Receiving-card models

The [NovaLCT 5.9.4 catalog](dll/ScanBordInfo.xml) lists 158 receiving-card
models under 131 IDs. Some IDs are shared. Use the complete list of candidates
unless a hardware ID identifies a particular variant.

```ts
import {
  getReceivingCardModelInfo,
  getReceivingCardModels,
  receivingCardModels,
} from '@novastar/native/ReceivingCardModels';

getReceivingCardModels(0x4508); // ['A5S']
getReceivingCardModels(0x4301); // ['MRV330Q-X', 'MRV332-X', 'MRV336']
getReceivingCardModels(0x4106, 0); // ['MRV412-N']
getReceivingCardModels(0xffff); // []

for (const model of getReceivingCardModelInfo(0x4508)) {
  console.log(model.name, model.supportsGammaTable, model.supportsFunctionTable,
    model.supportsFontLibrary);
}
console.log(receivingCardModels.length);
```

These lookups perform no I/O. Pass the unsigned model ID from
[`ReadScanCardModle`](generated/api/ReadScanCardModle.ts) and optionally a decoded
four-bit hardware ID. A missing or unmatched hardware ID preserves every candidate
in XML order. Each entry keeps its own flags. `hardwareId` and `supportsSoftwareTable`
are omitted when the XML omits them. The flags describe the catalog entry and
do not establish whether Smart Module monitoring is configured on the receiver.
See [screen diagnostics](../screen/DIAGNOSTICS.md#receiving-card-models) for live reads.

## Important note

This repository contains C# scripts, some wrapping for the generated API, and
the original binary libraries. All useful content is automatically generated from the decompiled
code of binary libraries in `generated` folder.
A description of the generated API is also available [here](https://sarakusha.github.io/novastar/modules/_novastar_native.html).

The checked-in DLLs come from NovaLCT V5.9.4. The assemblies at the root of
`dll/` come from the application's `Bin/` directory, including `TGDataManager.dll`,
which defines addresses and register lengths for receiving cards. The generator
also uses the `DecodeParamCbb` model from `Nova.DMLayer.Object.dll`.
`dll/ChipLib/` contains the DLLs directly under `Bin/ChipLib/`.
The generator reads `dll/ScanBordInfo.xml` from NovaLCT's `Bin/Config/` directory.
Update this file alongside the DLLs and run `pnpm run generate` to refresh the catalog.

## Development

From the repository root, select Node.js 26 LTS, install the workspace dependencies and build the codec used by the generator.

```bash
nvm use
pnpm install
pnpm --filter @novastar/codec run build
cd packages/native
```

Install the [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) and restore the pinned ILSpy tool with `dotnet tool restore` in `packages/native`.

Run this command to regenerate TypeScript from the C# files in `decompiled/`.

```bash
pnpm run generate
```

This runs the C# converter, splits the API into request factories, packs shared codecs and runs ESLint before replacing `generated/` and `lib/common/types.ts`. Unsupported methods are listed by name and have a throwing stub in `generated/Session.ts`.

Each generated file lists its inputs using paths relative to that file. For C#
declarations, the header links to the assembly and the one-based line of the
original identifier. Run `pnpm run decompile` to recreate the local C# files.
On model fields, `/* #123 */` refers to line 123 in that C# file. Fields restored
from a legacy snapshot include its path and line number.
For indexes assembled by the generator, the source points to the code that builds the index.

The generator keeps previously published requests and XML fields from the C#
snapshots in `src/legacy/` when their declarations are missing from the current
DLLs. It marks those request factories and session methods with `@deprecated`.
If NovaLCT restores a declaration, the generator uses the DLL again.

| Command | Result |
| --- | --- |
| `pnpm run decompile` | Decompile the DLLs in `dll/` to C# in `decompiled/`. |
| `pnpm run build` | Build the checked-in TypeScript into `dist/`. |
| `pnpm test` | Build the package and check packet bytes and addresses through its public API. |
| `pnpm run rebuild` | Recreate `decompiled/` from the DLLs, regenerate TypeScript and build the package. |
| `pnpm run clean` | Remove local build output from `bin/`, `obj/`, `build/` and `dist/`. |

## Ethernet port receiving-card positions

The buffer overload accepts NovaLCT’s complete 4096-byte position file for one Ethernet port. Each of its 1024 entries stores X and Y in pixels as little-endian 16-bit integers. The request factory builds the packet without communicating with a controller.

```ts
import positions from '@novastar/native/api/SetEthernetPortScannerXYBuffer';

const table = Buffer.alloc(4096);
table.writeUInt16LE(64, 4); // The second receiving card starts at X = 64.
const request = positions(0, false, 1, table); // Sender 0, port 1, acknowledgements enabled.
```

The packet layout comes from the file overload of `TGProtocolParser.SetEthernetPortScannerXY` in [Nova.Equipment.Protocol.TGProtocol.dll](dll/Nova.Equipment.Protocol.TGProtocol.dll).
