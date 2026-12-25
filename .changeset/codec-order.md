---
"@novastar/codec": patch
---

Serialize complete transfers on serial connections, including mixed send and trySend calls. A failed request no longer blocks later requests. Both send and trySend allow concurrent requests on TCP. Writes without replies complete with the transport write, without an extra 50 ms delay.
