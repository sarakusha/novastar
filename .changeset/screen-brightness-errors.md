---
"@novastar/screen": patch
---

Report transport errors from `WriteBrightness` after attempting every selected port. Successful sends still resolve to `null` without waiting for device acknowledgements.
