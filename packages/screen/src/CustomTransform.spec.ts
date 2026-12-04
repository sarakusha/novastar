// cspell:words FTSC TAISHAN
import { NSCardTypeEnum as Model } from '@novastar/native/NSCardType';

import { GetPortNumber, IsSaveScreenCfgToHW, IsSystemController } from './CustomTransform';

it.each([
  [Model.LP10SD1600, 16, true],
  [Model.FTSC4000_E, 16, true],
  [Model.MCTRL2000, 20, true],
  [Model.H_8xFiber, 40, true],
  [Model.TAISHAN_4xFiber, 20, true],
  [Model.KT20L, 1, true],
  [Model.Mee310, 12, false],
] as const)('uses the NovaLCT controller capabilities for model %i', (model, count, savesFlag) => {
  expect(IsSystemController(model)).toBe(true);
  expect(IsSaveScreenCfgToHW(model)).toBe(savesFlag);
  expect(GetPortNumber(model)).toBe(count);
});

it('uses four physical AL fiber outputs in 10 gigabit mode and forty by default', () => {
  expect(GetPortNumber(Model.AL_4xFiber)).toBe(40);
  expect(GetPortNumber(Model.AL_4xFiber, true)).toBe(4);
  expect(IsSystemController(Model.Scanner)).toBe(false);
});
