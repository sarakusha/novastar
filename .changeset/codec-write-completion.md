---
"@novastar/codec": patch
---

Wait for the transport to finish broadcast writes and report late errors. Closing the connection now rejects outstanding reads and writes immediately, including requests blocked by backpressure.
