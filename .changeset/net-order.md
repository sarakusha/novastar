---
"@novastar/net": minor
"@novastar/codec": minor
---

Support optional per-session TCP ordering via `net.open(address, { serial: true })` and expose `connection.isSerial`. Independent TCP requests can overlap by default.
