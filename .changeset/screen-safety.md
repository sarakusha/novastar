---
"@novastar/screen": patch
---

Reject invalid factory reset sender indices and keep NCP write and polling addresses fixed during transfers. Ignore failed Quick Config replies and reject malformed layouts. Return `null` for malformed successful DVI signal replies.
