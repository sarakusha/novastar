import type { ChipBaseExtendPropey } from '@novastar/native/unions';

export function readRegisters(chip: ChipBaseExtendPropey): Uint8Array | undefined {
  if (chip['@_xsi:type'] === 'Chip2200ExtendProperty') return chip.RegisterList;
  return undefined;
}
