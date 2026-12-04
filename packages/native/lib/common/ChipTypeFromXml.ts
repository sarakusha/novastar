import * as t from 'io-ts';

import EnumFromString from './EnumFromString';

/**
 * Decode the numeric ChipCode in NovaLCT 5.9.4's serialized ChipType class or the enum name in
 * older XML. The public model retains its numeric enum and encodes to its established enum name.
 * @see Nova.LCT.GigabitSystem.ProtocolEnum.dll, ChipType.ChipCode
 */
export default function ChipTypeFromXml<T extends Record<string, unknown>>(values: T, name: string) {
  const legacy = EnumFromString(values, name);
  return new t.Type<t.TypeOf<typeof legacy>, t.OutputOf<typeof legacy>>(
    name,
    legacy.is,
    (input, context) => {
      if (typeof input !== 'object' || input === null) {
        // Numeric strings are reverse keys of TS enums and must resolve to the number.
        if (typeof input === 'string' && /^\d+$/u.test(input.trim())) {
          return legacy.validate(Number(input), context);
        }
        return legacy.validate(input, context);
      }
      if (!Object.hasOwn(input, 'ChipCode') || !('ChipCode' in input)) return t.failure(input, context);
      const raw = input.ChipCode;
      const code = typeof raw === 'string' && /^\d+$/u.test(raw.trim()) ? Number(raw) : raw;
      if (typeof code !== 'number' || !Number.isInteger(code) || !legacy.is(code)) {
        return t.failure(input, context, 'Unknown or invalid ChipCode');
      }
      return t.success(code);
    },
    legacy.encode,
  );
}
