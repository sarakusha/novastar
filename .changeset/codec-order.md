---
"@novastar/codec": patch
---

Serialize complete transfers on serial connections, including mixed send and trySend calls. A failed request no longer blocks later requests. Independent TCP sends remain concurrent.
