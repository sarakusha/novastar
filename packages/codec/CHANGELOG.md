# Change Log

## 3.5.0

### Minor Changes

- 3f92ca8: Support optional per-session TCP ordering via `net.open(address, { serial: true })` and expose `connection.isSerial`. Independent TCP requests can overlap by default. In either mode, await each acknowledged `send` before starting a dependent step such as the next configuration block. A failed step throws. Already queued requests continue.

  Serial ordering is closest to the NovaLCT 5.9.4 communication loop. It waits for expected replies on the same connection and adds no fixed 50 ms delay to writes without replies. GMIB uses parallel TCP for smooth fades and checks each brightness acknowledgement.

### Patch Changes

- b792acd: Keep broadcast mode when splitting writes. Reject invalid request lengths, overflowing register ranges and incompatible Request instances before transmission.
- e33a3fc: Reject an in-flight broadcast when the connection closes or the stream fails. Stop waiting for drain when the encoder closes.
- fbd4dc4: Serialize complete transfers on serial connections, including mixed send and trySend calls. A failed request no longer blocks later requests. Both send and trySend allow concurrent requests on TCP. Writes without replies complete with the transport write, without an extra 50 ms delay.
- 90b98d2: Match responses to the requested registers and devices, avoid reusing active sequence numbers, and recover from invalid lengths in split responses.
- deef295: Wait for the transport to finish broadcast writes and report late errors. Closing the connection now rejects outstanding reads and writes immediately, including requests blocked by backpressure.

## 3.0.0

### Patch Changes

- Share session and connection constructors across CommonJS and ES modules so both loaders see the same session extensions.
- f6e78cc: Preserve the first response header byte when a serial or TCP stream splits
  the header between reads. This prevents a valid reply from timing out.

## 2.2.3

### Patch Changes

- fix(codec): suppress late timeout response

## 2.2.1

### Patch Changes

- 051d77e: Publish resolvable internal dependency ranges instead of workspace protocols.

## 2.2.0

### Patch Changes

- efd8973: tsup -> tsdown
  disable request blocking for network transport
  BREAKING CHANGE: replaced default export with named export in packages/screen/src/index.ts
- b2302bc: reduce connection log noise

## 2.2.0-alpha.3

### Patch Changes

- tsup -> tsdown
  disable request blocking for network transport
  BREAKING CHANGE: replaced default export with named export in packages/screen/src/index.ts

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.2.0-alpha.2](https://github.com/sarakusha/novastar/compare/v2.2.0-alpha.0...v2.2.0-alpha.2) (2026-01-30)

### Features

- non-blocking packet transmission
  ([85990ac](https://github.com/sarakusha/novastar/commit/85990aca36f068442cb72c654c8b52c7da91a1f1))

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.2.0-alpha.0](https://github.com/sarakusha/novastar/compare/v2.1.0...v2.2.0-alpha.0) (2025-04-28)

**Note:** Version bump only for package @novastar/codec

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.1.0](https://github.com/sarakusha/novastar/compare/v2.0.0...v2.1.0) (2024-10-28)

**Note:** Version bump only for package @novastar/codec

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.12...v2.0.0) (2024-10-16)

**Note:** Version bump only for package @novastar/codec

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0-alpha.12](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.11...v2.0.0-alpha.12) (2024-10-16)

**Note:** Version bump only for package @novastar/codec

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0-alpha.11](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.10...v2.0.0-alpha.11) (2023-10-02)

**Note:** Version bump only for package @novastar/codec

# [2.0.0-alpha.9](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.8...v2.0.0-alpha.9) (2022-12-01)

### Bug Fixes

- fixed bug in exports parameter
  ([6501581](https://github.com/sarakusha/novastar/commit/65015819349d6e90f9bb64bfece94f189ff00961)),
  closes [#611](https://github.com/sarakusha/novastar/issues/611)

# [2.0.0-alpha.7](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2022-10-14)

### Bug Fixes

- overlapped requests
  ([5b7d803](https://github.com/sarakusha/novastar/commit/5b7d8033a600179acec21f23367e7e669d5d269f))

# [2.0.0-alpha.6](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.6) (2022-05-26)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([91e891a](https://github.com/sarakusha/novastar/commit/91e891a8103d9c59665353b99a851628bfec3c44))
- added trySend method
  ([87e5ec4](https://github.com/sarakusha/novastar/commit/87e5ec428c12bf4b9a9bca0a767ccfb3a0f4d1da))
- automatic splitting into chunks when the maximum data size is exceeded
  ([1198d22](https://github.com/sarakusha/novastar/commit/1198d228a841b84292cd0c7f465c0be655c991b4))
- custom errors
  ([79df51f](https://github.com/sarakusha/novastar/commit/79df51f5b935ecad0961926c649ed785723eb0b2))
- hybrid npm package via package.json exports map
  ([609aef7](https://github.com/sarakusha/novastar/commit/609aef7a0f9f71d35a8a88a281f299cebb931f33))
- **session:** expandable session
  ([e5a3024](https://github.com/sarakusha/novastar/commit/e5a30243585467caba7cb60ce965e57ecac9d9b4))
- some helper functions
  ([14f504f](https://github.com/sarakusha/novastar/commit/14f504f6fc65d45c13629976ddff0a38a1f3d13d))
- some helper functions
  ([09acf48](https://github.com/sarakusha/novastar/commit/09acf48e2956d84571e1d8d6541cc61f0add3023))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

# [2.0.0-alpha.5](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.5) (2022-05-25)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([91e891a](https://github.com/sarakusha/novastar/commit/91e891a8103d9c59665353b99a851628bfec3c44))
- added trySend method
  ([87e5ec4](https://github.com/sarakusha/novastar/commit/87e5ec428c12bf4b9a9bca0a767ccfb3a0f4d1da))
- automatic splitting into chunks when the maximum data size is exceeded
  ([1198d22](https://github.com/sarakusha/novastar/commit/1198d228a841b84292cd0c7f465c0be655c991b4))
- custom errors
  ([79df51f](https://github.com/sarakusha/novastar/commit/79df51f5b935ecad0961926c649ed785723eb0b2))
- hybrid npm package via package.json exports map
  ([609aef7](https://github.com/sarakusha/novastar/commit/609aef7a0f9f71d35a8a88a281f299cebb931f33))
- **session:** expandable session
  ([e5a3024](https://github.com/sarakusha/novastar/commit/e5a30243585467caba7cb60ce965e57ecac9d9b4))
- some helper functions
  ([14f504f](https://github.com/sarakusha/novastar/commit/14f504f6fc65d45c13629976ddff0a38a1f3d13d))
- some helper functions
  ([09acf48](https://github.com/sarakusha/novastar/commit/09acf48e2956d84571e1d8d6541cc61f0add3023))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

# [2.0.0-alpha.4](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.4) (2022-05-25)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([91e891a](https://github.com/sarakusha/novastar/commit/91e891a8103d9c59665353b99a851628bfec3c44))
- added trySend method
  ([87e5ec4](https://github.com/sarakusha/novastar/commit/87e5ec428c12bf4b9a9bca0a767ccfb3a0f4d1da))
- automatic splitting into chunks when the maximum data size is exceeded
  ([1198d22](https://github.com/sarakusha/novastar/commit/1198d228a841b84292cd0c7f465c0be655c991b4))
- custom errors
  ([79df51f](https://github.com/sarakusha/novastar/commit/79df51f5b935ecad0961926c649ed785723eb0b2))
- **session:** expandable session
  ([e5a3024](https://github.com/sarakusha/novastar/commit/e5a30243585467caba7cb60ce965e57ecac9d9b4))
- some helper functions
  ([14f504f](https://github.com/sarakusha/novastar/commit/14f504f6fc65d45c13629976ddff0a38a1f3d13d))
- some helper functions
  ([09acf48](https://github.com/sarakusha/novastar/commit/09acf48e2956d84571e1d8d6541cc61f0add3023))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

# [2.0.0-alpha.3](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.3) (2022-05-24)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([91e891a](https://github.com/sarakusha/novastar/commit/91e891a8103d9c59665353b99a851628bfec3c44))
- added trySend method
  ([87e5ec4](https://github.com/sarakusha/novastar/commit/87e5ec428c12bf4b9a9bca0a767ccfb3a0f4d1da))
- automatic splitting into chunks when the maximum data size is exceeded
  ([1198d22](https://github.com/sarakusha/novastar/commit/1198d228a841b84292cd0c7f465c0be655c991b4))
- custom errors
  ([79df51f](https://github.com/sarakusha/novastar/commit/79df51f5b935ecad0961926c649ed785723eb0b2))
- **session:** expandable session
  ([e5a3024](https://github.com/sarakusha/novastar/commit/e5a30243585467caba7cb60ce965e57ecac9d9b4))
- some helper functions
  ([14f504f](https://github.com/sarakusha/novastar/commit/14f504f6fc65d45c13629976ddff0a38a1f3d13d))
- some helper functions
  ([09acf48](https://github.com/sarakusha/novastar/commit/09acf48e2956d84571e1d8d6541cc61f0add3023))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

# [2.0.0-alpha.2](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.2) (2022-02-08)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([91e891a](https://github.com/sarakusha/novastar/commit/91e891a8103d9c59665353b99a851628bfec3c44))
- added trySend method
  ([87e5ec4](https://github.com/sarakusha/novastar/commit/87e5ec428c12bf4b9a9bca0a767ccfb3a0f4d1da))
- automatic splitting into chunks when the maximum data size is exceeded
  ([1198d22](https://github.com/sarakusha/novastar/commit/1198d228a841b84292cd0c7f465c0be655c991b4))
- custom errors
  ([79df51f](https://github.com/sarakusha/novastar/commit/79df51f5b935ecad0961926c649ed785723eb0b2))
- **session:** expandable session
  ([e5a3024](https://github.com/sarakusha/novastar/commit/e5a30243585467caba7cb60ce965e57ecac9d9b4))
- some helper functions
  ([14f504f](https://github.com/sarakusha/novastar/commit/14f504f6fc65d45c13629976ddff0a38a1f3d13d))
- some helper functions
  ([09acf48](https://github.com/sarakusha/novastar/commit/09acf48e2956d84571e1d8d6541cc61f0add3023))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

# [2.0.0-alpha.1](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.1) (2022-02-08)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([91e891a](https://github.com/sarakusha/novastar/commit/91e891a8103d9c59665353b99a851628bfec3c44))
- added trySend method
  ([87e5ec4](https://github.com/sarakusha/novastar/commit/87e5ec428c12bf4b9a9bca0a767ccfb3a0f4d1da))
- automatic splitting into chunks when the maximum data size is exceeded
  ([1198d22](https://github.com/sarakusha/novastar/commit/1198d228a841b84292cd0c7f465c0be655c991b4))
- custom errors
  ([79df51f](https://github.com/sarakusha/novastar/commit/79df51f5b935ecad0961926c649ed785723eb0b2))
- **session:** expandable session
  ([e5a3024](https://github.com/sarakusha/novastar/commit/e5a30243585467caba7cb60ce965e57ecac9d9b4))
- some helper functions
  ([14f504f](https://github.com/sarakusha/novastar/commit/14f504f6fc65d45c13629976ddff0a38a1f3d13d))
- some helper functions
  ([09acf48](https://github.com/sarakusha/novastar/commit/09acf48e2956d84571e1d8d6541cc61f0add3023))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

# [2.0.0-alpha.0](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.0) (2022-02-08)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))

### Features

- added debug output
  ([5a43159](https://github.com/sarakusha/novastar/commit/5a43159e55c8174be2b77c5bd88f04d4e9a7f156))
- added trySend method
  ([e15cc80](https://github.com/sarakusha/novastar/commit/e15cc809531e62492ae9a6963e791594f790bf71))
- automatic splitting into chunks when the maximum data size is exceeded
  ([05b9b55](https://github.com/sarakusha/novastar/commit/05b9b55dea01755e060f8a4e936e00cd3c931f99))
- custom errors
  ([4de00a7](https://github.com/sarakusha/novastar/commit/4de00a72c28ebf9f07daaeb29e4a0e30a96097e0))
- **session:** expandable session
  ([f76e614](https://github.com/sarakusha/novastar/commit/f76e614df467d1b685f81b8f7f8d0eef0b479cab))
- some helper functions
  ([63ca277](https://github.com/sarakusha/novastar/commit/63ca2775155e1c64ecde14ad1c298b1e0f61d6f8))
- some helper functions
  ([3aa30dd](https://github.com/sarakusha/novastar/commit/3aa30ddbb11f3ba29aab6c518d0c3247b524ddeb))

### BREAKING CHANGES

- **session:** Session no longer contains API methods out of the box

## [1.0.8](https://github.com/sarakusha/novastar/compare/v1.0.5...v1.0.8) (2021-06-07)

### Bug Fixes

- decoding many packets at a time
  ([6fd7b3f](https://github.com/sarakusha/novastar/commit/6fd7b3f726d5542d498f965881f4ce91d258c6e9))
- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))

## [1.0.7](https://github.com/sarakusha/novastar/compare/v1.0.5...v1.0.7) (2021-05-20)

### Bug Fixes

- **connection:** catching data transmission errors
  ([8e74593](https://github.com/sarakusha/novastar/commit/8e74593453fec98aebb84134d67e833e57a71f36))
