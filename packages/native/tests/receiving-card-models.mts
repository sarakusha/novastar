import {
  getReceivingCardModelInfo,
  getReceivingCardModels,
  type ReceivingCardModel,
} from '@novastar/native/ReceivingCardModels';
import { receivingCardModels } from '@novastar/native';

export const models: readonly ReceivingCardModel[] = getReceivingCardModelInfo(0x4106, 0);
export const names: readonly string[] = getReceivingCardModels(0x4508);
export const gamma: boolean = receivingCardModels[0].supportsGammaTable;
// @ts-expect-error Catalog entries are immutable.
models[0].name = 'renamed';
