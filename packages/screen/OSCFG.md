# NovaLCT OSCFG backups

<!-- cspell:ignore OSCFG Oscfg Configurator Exportor scrgxmap selfloader -->

An OSCFG file from NovaLCT 5.9.4 is a ZIP of screen topology, sender metadata, receiving-card files and optional monitor data. `loadOscfg` and `decodeOscfg` read its configuration in memory. `saveOscfg` writes a replacement file after encoding and validation succeed. Files under `backup/` use the NovaLCT names and XML schema, including `screen.scr`, `sender.cfg`, `version.cfg`, `selfloader.rcfgx` and `scrgxmap.map`. Monitor files survive a decode and encode cycle. NovaLCT exports can also contain monitoring and cloud-registration data. Supply a `selfloader` file explicitly if the backup should include the editor's current, unassigned RCFGX.

### Capture and save

`controller.exportOscfg()` discovers senders, reads topology and captures every card referenced by the layout. Pass `receivingCards: []` for topology and sender metadata only, or an array of zero-based targets for a partial capture. Addresses with matching register binaries and XML share one RCFGX. A failed card appears in the archive's `readFailures` address list. The live result also includes the original cause in `readErrors`. Both capture steps are read-only.

```ts
import { saveOscfg, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const target = { sender: 0, port: 1, receivingCard: 2 };
const backup = await controller.exportOscfg({ receivingCards: [target] });
saveOscfg('installation.oscfg', backup);
for (const { target, cause } of backup.readErrors) console.error(target, cause);
```

`connectionName`, `serialNumber` and `version` supply optional metadata. Use `encodeOscfg(backup)` to return the ZIP as a `Buffer` and `decodeOscfg(bytes)` to read it back in memory. The file equivalents take a path in an existing directory. The decoder validates the screen, mapped files and addresses. The encoder replaces the destination only after successful encoding.

### Select and restore

`preflightOscfgRestore` checks the selected files, target addresses, sender model for topology, each selected card's capability reply, and the active driver chip when the RCFGX identifies it. Its result lists filenames, target addresses, and requested persistence. `restoreOscfg` performs its own preflight, then applies the selected sections. Set `topology: true` to apply the SCR. Select receiving cards by mapped filename, zero-based address, or both. Supplying both filters selects their intersection. Use `receivingCards: true` to apply a complete map. If the archive records read failures, select the available files or cards explicitly. An embedded flash-write or erase command rejects that RCFGX during preflight.

Sender metadata is preserved. Changing a sender's active redundancy mode is unsupported. NovaLCT stores a single sender model in `sender.cfg`. When this file is present, topology restore requires all referenced senders to match that model and the connected redundancy mapping to match the archive. A receiving-card restore requires a sendable RCCB and a card that supports RCFGX. The unassigned `selfloader.rcfgx` and monitor files are available for inspection.

```ts
import { loadOscfg } from '@novastar/screen';

await controller.readTopology(); // Discover the targets if this is a new controller.
const config = loadOscfg('screen.oscfg');
const options = {
  receivingCards: { targets: [{ sender: 0, port: 1, receivingCard: 2 }] },
  persist: { receivingCards: true },
};
const plan = await controller.preflightOscfgRestore(config, options);
console.log(plan.receivingCards);
await controller.restoreOscfg(config, options);
```

The standalone forms are `exportOscfg(controller, options?)`, `preflightOscfgRestore(controller, config, options)` and `restoreOscfg(controller, config, options)`. A custom controller wrapper supplies the session and current device inventory. Its optional `onTopologyApplied` callback runs after the active geometry has been acknowledged.

Persistence runs only when requested, after all active writes succeed. `persist.receivingCards` sends the acknowledged SPI save to each selected card. `persist.topology` prepares the sender's software-space image during preflight and writes it after the active transfer. `ScreenConfigurator` provides this preparation step, and custom controller wrappers can implement `prepareTopologyPersistence`. A transport error can leave earlier writes active. An acknowledgement confirms the save command. Retention through a device power cycle remains unverified.

The archive structure follows `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` `DataExportor.SaveBackupFiles` and `SaveScreenParams`, and `Nova.Xml.Serialization.XmlSerializableObject.dll` `SerializableDictionary<TKey,TValue>.WriteXml`. Restore follows the addressed BIN workflow in `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` `UCScanBoardPingBoss.btnSaveToHW_Click`. NovaLCT offers optional SPI storage in `SaveToHW2`. This API limits SPI storage to the chosen card addresses.

The original .NET serializers read the generated `sender.cfg` and `scrgxmap.map` in compatibility checks. The TypeScript decoder also read those files as written by the original serializers. The hardware transport tests use simulated replies.
