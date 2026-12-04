import { Chip2200ExtendProperty } from '@novastar/native/Chip2200ExtendProperty';
import type { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import { ChipBaseExtendPropey } from '@novastar/native/unions';

// A field declared as a concrete class can omit its XML type attribute.
export const registerList: string | undefined =
  Chip2200ExtendProperty.encode({ RegisterList: new Uint8Array([1, 2]) }).RegisterList;

export function readRegister(config: ScanBoardProperty): number | undefined {
  const chip = config.ChipPropey;
  if (chip?.['@_xsi:type'] === 'Chip2053ExtendPropety') return chip.RedRegValueConfigFirst;
  return undefined;
}

export function encodeRegisters(chip: ChipBaseExtendPropey): string | undefined {
  if (chip['@_xsi:type'] === 'Chip2200ExtendProperty') {
    // @ts-expect-error A decoded base64 field is binary.
    const invalid: string | undefined = chip.RegisterList;
    void invalid;
  }
  const encoded = ChipBaseExtendPropey.encode(chip);
  if (encoded['@_xsi:type'] === 'Chip2200ExtendProperty') return encoded.RegisterList;
  return undefined;
}
