---
"@novastar/taurus": patch
---

Close the management connection and reject pending requests when a packet has an invalid header checksum.
Reject interrupted FTP uploads and close both sockets when the player denies or aborts a transfer.
