/** Snapshot plain configuration models, including mutable register bytes and SCR section metadata. */
export function cloneConfigValue<T>(value: T): T;
export function cloneConfigValue(value: unknown): unknown {
  if (Buffer.isBuffer(value)) return Buffer.from(value);
  if (value instanceof Uint8Array) return value.slice();
  if (value instanceof Date) return new Date(value.getTime());
  if (Array.isArray(value)) return value.map(cloneConfigValue);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Reflect.ownKeys(value).map((key) => [key, cloneConfigValue(Reflect.get(value, key))]),
    );
  }
  return value;
}
