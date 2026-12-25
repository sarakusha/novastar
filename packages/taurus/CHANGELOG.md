# @novastar/taurus

## 0.4.3

### Patch Changes

- f067281: Close the management connection and reject pending requests when a packet has an invalid header checksum.
  Reject interrupted FTP uploads and close both sockets when the player denies or aborts a transfer.
- Updated dependencies [b792acd]
- Updated dependencies [e33a3fc]
- Updated dependencies [fbd4dc4]
- Updated dependencies [90b98d2]
- Updated dependencies [deef295]
- Updated dependencies [3f92ca8]
  - @novastar/codec@3.5.0

## 0.4.2

### Patch Changes

- Updated dependencies [f6e78cc]
  - @novastar/codec@3.0.0

## 0.4.1

### Patch Changes

- Replace the workspace-only codec dependency with its published npm range.

## 0.4.0

### Minor Changes

- dc7fb33: Add authenticated module-calibration inspection and loading with receiving-card flash persistence, partial-module validation, progress and readiness polling.

## 0.3.0

### Minor Changes

- 0953421: Decode and validate receiving-card firmware embedded in NovaLCT NCP packages, and add typed Taurus
  APIs for reading card versions, applying firmware to explicit targets, and tracking file and overall
  progress without ADB.

## 0.2.0

### Minor Changes

- c122191: <!-- cspell:ignore RCCB -->

  Expose the original NCP cabinet RCCB binary and add Taurus APIs for authenticated FTP upload,
  applying a device-local receiving-card configuration, and progress reporting.

- 39acff0: Add typed video-source mode, HDMI signal and EDID, scaling, video offset, and physical LED screen
  geometry APIs.

## 0.1.0

### Minor Changes

- b526755: Add a client for authenticated Taurus player management, brightness, and ambient light.
