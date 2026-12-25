# Change Log

## 3.5.0

### Minor Changes

- 3f92ca8: Support optional per-session TCP ordering via `net.open(address, { serial: true })` and expose `connection.isSerial`. Independent TCP requests can overlap by default. In either mode, await each acknowledged `send` before starting a dependent step such as the next configuration block. A failed step throws. Already queued requests continue.

  Serial ordering is closest to the NovaLCT 5.9.4 communication loop. It waits for expected replies on the same connection and adds no fixed 50 ms delay to writes without replies. GMIB uses parallel TCP for smooth fades and checks each brightness acknowledgement.

### Patch Changes

- 7ade36c: Cancel pending connections and scheduled reconnects on close or release. Late socket events no longer affect a replacement session.
- Updated dependencies [b792acd]
- Updated dependencies [e33a3fc]
- Updated dependencies [fbd4dc4]
- Updated dependencies [90b98d2]
- Updated dependencies [deef295]
- Updated dependencies [3f92ca8]
  - @novastar/codec@3.5.0

## 3.0.0

### Patch Changes

- Open the session when the TCP connection is established and reuse it until close.
- Updated dependencies [f6e78cc]
  - @novastar/codec@3.0.0

## 2.2.3

### Patch Changes

- fix(net): use interface-specific broadcast for device discovery
- Updated dependencies
  - @novastar/codec@2.2.3

## 2.2.1

### Patch Changes

- 051d77e: Publish resolvable internal dependency ranges instead of workspace protocols.
- Updated dependencies [051d77e]
  - @novastar/codec@2.2.1

## 2.2.0

### Patch Changes

- efd8973: tsup -> tsdown
  disable request blocking for network transport
  BREAKING CHANGE: replaced default export with named export in packages/screen/src/index.ts
- Updated dependencies [efd8973]
  - @novastar/codec@2.2.0

## 2.2.0-alpha.3

### Patch Changes

- tsup -> tsdown
  disable request blocking for network transport
  BREAKING CHANGE: replaced default export with named export in packages/screen/src/index.ts
- Updated dependencies
  - @novastar/codec@2.2.0-alpha.3

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.2.0-alpha.2](https://github.com/sarakusha/novastar/compare/v2.2.0-alpha.0...v2.2.0-alpha.2) (2026-01-30)

**Note:** Version bump only for package @novastar/net

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.2.0-alpha.0](https://github.com/sarakusha/novastar/compare/v2.1.0...v2.2.0-alpha.0) (2025-04-28)

**Note:** Version bump only for package @novastar/net

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.1.0](https://github.com/sarakusha/novastar/compare/v2.0.0...v2.1.0) (2024-10-28)

**Note:** Version bump only for package @novastar/net

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.12...v2.0.0) (2024-10-16)

**Note:** Version bump only for package @novastar/net

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0-alpha.12](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.11...v2.0.0-alpha.12) (2024-10-16)

### Code Refactoring

- convert default export to named export
  ([b4008da](https://github.com/sarakusha/novastar/commit/b4008dae1d696c245898e623584fcb7ae7634668))

### BREAKING CHANGES

- Convert default export to named export

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0-alpha.11](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.10...v2.0.0-alpha.11) (2023-10-02)

**Note:** Version bump only for package @novastar/net

# [2.0.0-alpha.9](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.8...v2.0.0-alpha.9) (2022-12-01)

**Note:** Version bump only for package @novastar/net

# [2.0.0-alpha.8](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.7...v2.0.0-alpha.8) (2022-10-28)

### Features

- export of public symbols
  ([da1d07f](https://github.com/sarakusha/novastar/commit/da1d07f5b10a64a6857a09c37b2411fdec1923eb))

# [2.0.0-alpha.7](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2022-10-14)

### Features

- added the ability to search by address or subnet
  ([f799a41](https://github.com/sarakusha/novastar/commit/f799a412b1cfddc7cba555f9e10c8d8be99a4c95))

# [2.0.0-alpha.6](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.6) (2022-05-26)

### Features

- hybrid npm package via package.json exports map
  ([609aef7](https://github.com/sarakusha/novastar/commit/609aef7a0f9f71d35a8a88a281f299cebb931f33))

### Reverts

- 1.0.8
  ([a59bda0](https://github.com/sarakusha/novastar/commit/a59bda0e9acd1660280dc32ac4a0e732c4148ee4))

# [2.0.0-alpha.5](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.5) (2022-05-25)

### Features

- hybrid npm package via package.json exports map
  ([609aef7](https://github.com/sarakusha/novastar/commit/609aef7a0f9f71d35a8a88a281f299cebb931f33))

### Reverts

- 1.0.8
  ([a59bda0](https://github.com/sarakusha/novastar/commit/a59bda0e9acd1660280dc32ac4a0e732c4148ee4))

# [2.0.0-alpha.4](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.4) (2022-05-25)

### Reverts

- 1.0.8
  ([a59bda0](https://github.com/sarakusha/novastar/commit/a59bda0e9acd1660280dc32ac4a0e732c4148ee4))

# [2.0.0-alpha.3](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.3) (2022-05-24)

### Reverts

- 1.0.8
  ([a59bda0](https://github.com/sarakusha/novastar/commit/a59bda0e9acd1660280dc32ac4a0e732c4148ee4))

# [2.0.0-alpha.2](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.2) (2022-02-08)

### Reverts

- 1.0.8
  ([a59bda0](https://github.com/sarakusha/novastar/commit/a59bda0e9acd1660280dc32ac4a0e732c4148ee4))

# [2.0.0-alpha.1](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.1) (2022-02-08)

### Reverts

- 1.0.8
  ([a59bda0](https://github.com/sarakusha/novastar/commit/a59bda0e9acd1660280dc32ac4a0e732c4148ee4))

# [2.0.0-alpha.0](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.0) (2022-02-08)

### Reverts

- 1.0.8
  ([84a1dfc](https://github.com/sarakusha/novastar/commit/84a1dfce8ecc4ca1b642c620d2c15046586009f5))
