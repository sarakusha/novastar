# Change Log

## 3.4.0

### Minor Changes

- Look up receiving-card models and their supported tables and font library using the NovaLCT 5.9.4 catalog. Shared model IDs return all candidates unless a hardware ID identifies a variant.

## 3.0.0

### Major Changes

- b6ee9e6: Generate request factories and chip configuration codecs from NovaLCT 5.9.4.
  Keep the legacy brightness, resolution and hardware-function requests available
  as deprecated methods. NovaLCT now uses `NSCardTypeEnum.T10_O` and `T20_O` for
  the previous T10 and T20 hardware IDs. The names `T10` and `T20` refer to the
  newer IDs. In `AutoSetStepTypeEnum`, `New_ChannelChoice` now occupies ID 12,
  shifting the steps from `New_RGBMapping` through `None` to IDs 13–19.

### Minor Changes

- 586f994: Read one receiving card into a NovaLCT RCFGX, including its live register data and
  the XML properties recognized by the library. Support the NovaLCT 5.9.4 driver
  catalog and native buffer requests for port coordinate tables. Read and apply screen
  topologies, export OSCFG backups, and restore selected compatible sections with
  explicit persistence.

### Patch Changes

- Updated dependencies [f6e78cc]
  - @novastar/codec@3.0.0

## 2.5.1

### Patch Changes

- 7329dc4: Accept both legacy 32-entry and current 64-entry receiving-card DATA group mappings.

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

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.2.0-alpha.2](https://github.com/sarakusha/novastar/compare/v2.2.0-alpha.0...v2.2.0-alpha.2) (2026-01-30)

**Note:** Version bump only for package @novastar/native

# [2.2.0-alpha.0](https://github.com/sarakusha/novastar/compare/v2.1.0...v2.2.0-alpha.0) (2025-04-28)

**Note:** Version bump only for package @novastar/native

# [2.1.0](https://github.com/sarakusha/novastar/compare/v2.0.0...v2.1.0) (2024-10-28)

### Bug Fixes

- invalid path ([c6f99df](https://github.com/sarakusha/novastar/commit/c6f99df48463909f52aeea8c4b2f2ab12277c2bd))

# [2.0.0](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.12...v2.0.0) (2024-10-16)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.12](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.11...v2.0.0-alpha.12) (2024-10-16)

### Features

- added support for the latest version of novalct ([28689a0](https://github.com/sarakusha/novastar/commit/28689a02956032a74b9ce35f439a1d84708a48b9))
- generated files added ([5689376](https://github.com/sarakusha/novastar/commit/5689376043acb9ce8be78dcc73b69e9048674870))
- NovaLCT 5.6 ([265d3bb](https://github.com/sarakusha/novastar/commit/265d3bb59ed8eb5dd1c39efbe5d0296e4a781eb6))
- typescript@5, dotnet@8, node@20 ([84b7c06](https://github.com/sarakusha/novastar/commit/84b7c0632ac5796606a02c9e69167ffde24865d9))

# [2.0.0-alpha.11](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.10...v2.0.0-alpha.11) (2023-10-02)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.10](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.9...v2.0.0-alpha.10) (2023-02-02)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.9](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.8...v2.0.0-alpha.9) (2022-12-01)

### Bug Fixes

- fixed bug in exports parameter ([6501581](https://github.com/sarakusha/novastar/commit/65015819349d6e90f9bb64bfece94f189ff00961)), closes [#611](https://github.com/sarakusha/novastar/issues/611)

# [2.0.0-alpha.8](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.7...v2.0.0-alpha.8) (2022-10-28)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.7](https://github.com/sarakusha/novastar/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2022-10-14)

### Features

- replacing buffer with uint8array ([693ff3f](https://github.com/sarakusha/novastar/commit/693ff3f0b2f981a904aa1d7d960924e6bdddb42d))

# [2.0.0-alpha.6](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.6) (2022-05-26)

### Features

- hybrid npm package via package.json exports map ([609aef7](https://github.com/sarakusha/novastar/commit/609aef7a0f9f71d35a8a88a281f299cebb931f33))

# [2.0.0-alpha.5](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.5) (2022-05-25)

### Features

- hybrid npm package via package.json exports map ([609aef7](https://github.com/sarakusha/novastar/commit/609aef7a0f9f71d35a8a88a281f299cebb931f33))

# [2.0.0-alpha.4](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.4) (2022-05-25)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.3](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.3) (2022-05-24)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.2](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.2) (2022-02-08)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.1](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.1) (2022-02-08)

**Note:** Version bump only for package @novastar/native

# [2.0.0-alpha.0](https://github.com/sarakusha/novastar/compare/v1.0.5...v2.0.0-alpha.0) (2022-02-08)

**Note:** Version bump only for package @novastar/native
