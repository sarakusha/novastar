---
'@novastar/native': major
---

Generate request factories and chip configuration codecs from NovaLCT 5.9.4.
Keep the legacy brightness, resolution and hardware-function requests available
as deprecated methods. NovaLCT now uses `NSCardTypeEnum.T10_O` and `T20_O` for
the previous T10 and T20 hardware IDs. The names `T10` and `T20` refer to the
newer IDs. In `AutoSetStepTypeEnum`, `New_ChannelChoice` now occupies ID 12,
shifting the steps from `New_RGBMapping` through `None` to IDs 13–19.
