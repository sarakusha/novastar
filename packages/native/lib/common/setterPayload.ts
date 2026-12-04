// The C# packet builders rely on checked array indexing and exact-length copies.
export function at<T>(source: ArrayLike<T>, index: number): T {
  if (!Number.isInteger(index) || index < 0 || index >= source.length) {
    throw new RangeError('Array index out of bounds');
  }
  return source[index];
}

export function copy(
  source: Buffer | number[],
  sourceIndex: number,
  destination: Buffer,
  destinationIndex: number,
  count: number,
): void {
  if (
    !Number.isInteger(count) ||
    count < 0 ||
    !Number.isInteger(sourceIndex) ||
    sourceIndex < 0 ||
    sourceIndex + count > source.length ||
    !Number.isInteger(destinationIndex) ||
    destinationIndex < 0 ||
    destinationIndex + count > destination.length
  ) {
    throw new RangeError('Array copy out of bounds');
  }
  const bytes = Buffer.isBuffer(source) ? source : Buffer.from(source);
  bytes.copy(destination, destinationIndex, sourceIndex, sourceIndex + count);
}

export function patchInteger(length: number, value: number): Buffer {
  const bytes = Buffer.alloc(length);
  for (let i = 0; i < length; i++) bytes[i] = value >> (i * 8);
  return bytes;
}

// Math.Round(double, digits) in .NET uses midpoint-to-even rounding.
export function roundToEven(value: number, digits: number): number {
  if (Math.abs(value) >= 1e16) return value;
  const scale = 10 ** digits;
  const scaled = value * scale;
  const lower = Math.floor(scaled);
  return (scaled - lower === 0.5 ? lower + (lower % 2 !== 0 ? 1 : 0) : Math.round(scaled)) / scale;
}

// The C# builder formats an integer in hexadecimal, then parses the text as decimal.
export function parseHexAsDecimalByte(value: number): number {
  const hex = (value >>> 0).toString(16);
  const byte = Number(hex);
  if (!/^\d+$/.test(hex) || byte > 255) throw new RangeError('Invalid decimal byte');
  return byte;
}

// Guid.ToByteArray() writes the first three fields in little-endian order.
export function guidBytes(guid: string): Buffer {
  const match = /^([\da-f]{8})-([\da-f]{4})-([\da-f]{4})-([\da-f]{4})-([\da-f]{12})$/i.exec(guid);
  if (!match) throw new TypeError('Expected a GUID in xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx format');
  const bytes = Buffer.from(match.slice(1).join(''), 'hex');
  bytes.subarray(0, 4).reverse();
  bytes.subarray(4, 6).reverse();
  bytes.subarray(6, 8).reverse();
  return bytes;
}
