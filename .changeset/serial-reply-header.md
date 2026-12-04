---
'@novastar/codec': patch
---

Preserve the first response header byte when a serial or TCP stream splits
the header between reads. This prevents a valid reply from timing out.
