---
"@novastar/net": minor
"@novastar/codec": minor
---

Support optional per-session TCP ordering via `net.open(address, { serial: true })` and expose `connection.isSerial`. Independent TCP requests can overlap by default. In either mode, await each acknowledged `send` before starting a dependent step such as the next configuration block. A failed step throws. Already queued requests continue.

Serial ordering is closest to the NovaLCT 5.9.4 communication loop. It waits for expected replies on the same connection and adds no fixed 50 ms delay to writes without replies. GMIB uses parallel TCP for smooth fades and checks each brightness acknowledgement.
