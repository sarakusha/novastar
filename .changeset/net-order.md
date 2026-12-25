---
"@novastar/net": minor
"@novastar/codec": minor
---

Support optional per-session TCP ordering via `net.open(address, { serial: true })` and expose `connection.isSerial`. Independent TCP requests can overlap by default. In either mode, await each acknowledged `send` before starting a dependent step such as the next configuration block. A failed step throws. Already queued requests continue.
