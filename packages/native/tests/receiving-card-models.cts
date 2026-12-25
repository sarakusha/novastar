import { getReceivingCardModelInfo, type ReceivingCardModel } from '@novastar/native';
import { getReceivingCardModels, receivingCardModels } from '@novastar/native/ReceivingCardModels';

export const names: readonly string[] = getReceivingCardModels(0x4106, 1);
export const models: readonly ReceivingCardModel[] = getReceivingCardModelInfo(0x4301);
export const hardware: number | undefined = receivingCardModels[0].hardwareId;
