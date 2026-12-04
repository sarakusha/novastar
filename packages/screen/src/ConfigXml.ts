import { isDeepStrictEqual } from 'node:util';

import { encodeChipTypeXml } from '@novastar/native/ChipType';
import { XMLBuilder, XMLParser, XMLValidator } from 'fast-xml-parser';
import { isLeft } from 'fp-ts/lib/Either.js';
import type * as t from 'io-ts';
import { PathReporter } from 'io-ts/lib/PathReporter.js';

import { cloneConfigValue } from './cloneConfigValue';

const parserOptions = { ignoreAttributes: false, parseTagValue: false };
const parser = new XMLParser(parserOptions);
const orderedOptions = {
  ...parserOptions,
  preserveOrder: true,
  trimValues: false,
  commentPropName: '#comment',
  cdataPropName: '#cdata',
};
const orderedParser = new XMLParser(orderedOptions);
const builder = new XMLBuilder({ ...orderedOptions, suppressEmptyNode: true });

interface XmlNode {
  [name: string]: XmlNode[] | string | Record<string, string> | undefined;
  ':@'?: Record<string, string>;
}

type XmlFields = Record<string, unknown>;

type XmlEncoding = 'utf8' | 'utf16le' | 'utf16be';

function getEncoding(bytes: Buffer): XmlEncoding {
  if ((bytes[0] === 0xff && bytes[1] === 0xfe) || (bytes[0] === 0x3c && bytes[1] === 0)) {
    return 'utf16le';
  }
  if ((bytes[0] === 0xfe && bytes[1] === 0xff) || (bytes[0] === 0 && bytes[1] === 0x3c)) {
    return 'utf16be';
  }
  return 'utf8';
}

function readText(bytes: Buffer, encoding: XmlEncoding): string {
  return encoding === 'utf16be'
    ? Buffer.from(bytes).swap16().toString('utf16le')
    : bytes.toString(encoding);
}

function writeText(text: string, encoding: XmlEncoding): Buffer {
  return encoding === 'utf16be'
    ? Buffer.from(text, 'utf16le').swap16()
    : Buffer.from(text, encoding);
}

const isFields = (value: unknown): value is XmlFields =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

function childCodec(codec: t.Mixed | undefined, name: string): t.Mixed | undefined {
  if (!codec) return undefined;
  if ('props' in codec) return (codec.props as t.Props)[name];
  if ('types' in codec) {
    for (const component of codec.types as t.Mixed[]) {
      const child = childCodec(component, name);
      if (child) return child;
    }
  }
  if ('type' in codec && !('types' in codec)) return childCodec(codec.type as t.Mixed, name);
  return undefined;
}

const primitiveItemNames = new Set(['Char', 'Double', 'Int', 'String', 'Uint', 'Ulong', 'Ushort']);

function listItemName(codec: t.Mixed | undefined, nodes: XmlNode[]): string | undefined {
  if (codec && 'xmlItemName' in codec && typeof codec.xmlItemName === 'string') {
    return codec.xmlItemName;
  }
  // Earlier native versions expose the ordinary array tag through the codec name.
  if (codec?.name.endsWith('Array') && 'type' in codec) {
    const item = codec.name.slice(0, -5);
    return primitiveItemNames.has(item) ? item.toLowerCase() : item;
  }
  return nodes.flatMap(Object.keys).find((key) => /^[^#?:@]/u.test(key));
}

const childNodes = (node: XmlNode, name: string): XmlNode[] => {
  const children = node[name];
  return Array.isArray(children) ? children : [];
};

function putAttribute(node: XmlNode, name: string, value: unknown): void {
  if (value !== undefined) (node[':@'] ??= {})[name] = String(value);
  else if (node[':@']) delete node[':@'][name];
}

function patchChildren(
  nodes: XmlNode[],
  name: string,
  before: unknown[],
  after: unknown[],
  codec?: t.Mixed,
): XmlNode[] {
  let index = 0;
  const result = nodes.flatMap((node) => {
    if (!Object.hasOwn(node, name)) return [node];
    const item = index;
    index += 1;
    if (item >= after.length) return [];
    return [patchNode(node, name, before[item], after[item], codec)];
  });
  for (; index < after.length; index += 1) {
    result.push(patchNode({ [name]: [] }, name, before[index], after[index], codec));
  }
  return result;
}

function patchNode(
  node: XmlNode,
  name: string,
  before: unknown,
  after: unknown,
  codec?: t.Mixed,
): XmlNode {
  if (isDeepStrictEqual(before, after)) return node;
  const result: XmlNode = { ...node };
  if (node[':@']) result[':@'] = { ...node[':@'] };
  let children = childNodes(node, name);
  // 5.9.4 serializes driver identities as ChipType objects. Preserve this representation
  // on edits, including unrelated changes to older files that still use legacy enum text.
  if (
    name === 'DriverChipType' &&
    typeof after === 'string' &&
    children.some((child) => 'ChipCode' in child) &&
    codec
  ) {
    const driver = codec.decode(after);
    if (isLeft(driver)) throw new TypeError('Unknown receiving-card driver');
    const changed = encodeChipTypeXml(driver.right);
    for (const [key, value] of Object.entries(changed)) {
      children = patchChildren(children, key, [], [value]);
    }
    result[name] = children;
    return result;
  }
  if (Array.isArray(after)) {
    const previousItems = Array.isArray(before) ? before : [];
    const item = listItemName(codec, children);
    if (item) {
      const itemCodec = codec && 'type' in codec ? (codec.type as t.Mixed) : undefined;
      children = patchChildren(children, item, previousItems, after, itemCodec);
    } else if (after.length) {
      throw new TypeError(`Unrecognized XML list: ${name}`);
    }
  } else if (isFields(after)) {
    const previousFields = isFields(before) ? before : {};
    const propertyCodec =
      codec && 'selectXmlSubtype' in codec && typeof codec.selectXmlSubtype === 'function'
        ? (codec.selectXmlSubtype(after['@_xsi:type']) as t.Mixed | undefined)
        : codec;
    const keys = new Set([...Object.keys(previousFields), ...Object.keys(after)]);
    for (const key of keys) {
      const oldValue = previousFields[key];
      const newValue = after[key];
      if (isDeepStrictEqual(oldValue, newValue)) continue;
      if (key.startsWith('@_')) putAttribute(result, key, newValue);
      else if (key === '#text') {
        children = children.filter((child) => !Object.hasOwn(child, '#text'));
        if (newValue !== undefined) children.push({ '#text': String(newValue) });
      } else {
        const fieldCodec = childCodec(propertyCodec, key);
        const repeatedElement =
          Array.isArray(oldValue) && children.filter((child) => key in child).length > 1;
        children = patchChildren(
          children,
          key,
          repeatedElement ? oldValue : [oldValue],
          newValue === undefined
            ? []
            : repeatedElement && Array.isArray(newValue)
              ? newValue
              : [newValue],
          fieldCodec,
        );
      }
    }
  } else {
    // A changed scalar replaces its text or CDATA. Comments and other markup stay in place.
    children = children.filter((child) => !('#text' in child || '#cdata' in child));
    if (after !== undefined) children.push({ '#text': String(after) });
  }
  result[name] = children;
  return result;
}

const withoutBom = (text: string): string => text.replace(/^\ufeff/u, '');

function decodeValue<C extends t.Mixed>(codec: C, text: string): t.TypeOf<C> {
  const xml = withoutBom(text);
  if (/<!DOCTYPE\s/iu.test(xml) || XMLValidator.validate(xml) !== true) {
    throw new TypeError(`Invalid ${codec.name} XML`);
  }
  const parsed: unknown = parser.parse(xml);
  if (!isFields(parsed) || !Object.hasOwn(parsed, codec.name)) {
    throw new TypeError(`Missing ${codec.name} XML root`);
  }
  const value = parsed[codec.name];
  const decoded = codec.decode(value === '' ? {} : value);
  if (isLeft(decoded)) throw new TypeError(PathReporter.report(decoded).join('\n'));
  return decoded.right;
}

// Validate the round-trip by comparing supplied values. A newly constructed object may omit
// defaults, and Node's Buffer and Uint8Array both represent the same XML Base64 value.
function assertRoundTrip(expected: unknown, actual: unknown, path: string): void {
  if (expected === undefined) return;
  if (expected instanceof Uint8Array && actual instanceof Uint8Array) {
    if (Buffer.from(expected).equals(actual)) return;
  } else if (
    Array.isArray(expected) &&
    Array.isArray(actual) &&
    expected.length === actual.length
  ) {
    expected.forEach((value, index) => assertRoundTrip(value, actual[index], `${path}[${index}]`));
    return;
  } else if (
    isFields(expected) &&
    isFields(actual) &&
    !(expected instanceof Uint8Array || expected instanceof Date || Array.isArray(actual))
  ) {
    Object.entries(expected).forEach(([key, value]) => {
      assertRoundTrip(value, actual[key], `${path}.${key}`);
    });
    return;
  } else if (isDeepStrictEqual(expected, actual)) return;
  throw new TypeError(`Invalid XML value at ${path}`);
}

const xmlns = {
  '@_xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
  '@_xmlns:xsd': 'http://www.w3.org/2001/XMLSchema',
};

function needsXsiNamespace(nodes: XmlNode[]): boolean {
  return nodes.some((node) => {
    const attributes = node[':@'] ?? {};
    if (attributes['@_xmlns:xsi']) return false;
    return (
      Object.keys(attributes).some((name) => name.startsWith('@_xsi:')) ||
      Object.values(node).some((value) => Array.isArray(value) && needsXsiNamespace(value))
    );
  });
}

export class ConfigXml<C extends t.Mixed> {
  readonly value: t.TypeOf<C>;
  readonly #source: Buffer;
  readonly #original: t.TypeOf<C>;
  readonly #encoding: XmlEncoding;

  constructor(
    private readonly codec: C,
    bytes: Buffer,
    private readonly encodeValue: C['encode'] = codec.encode,
  ) {
    this.#source = Buffer.from(bytes);
    this.#encoding = getEncoding(bytes);
    this.value = cloneConfigValue(decodeValue(codec, readText(bytes, this.#encoding)));
    this.#original = cloneConfigValue(this.value);
  }

  hasChanged(config: t.TypeOf<C>): boolean {
    return !isDeepStrictEqual(this.#original, config);
  }

  /** Independent model as decoded before any edits. Used to compile differences into the paired RCCB. */
  originalValue(): t.TypeOf<C> {
    return cloneConfigValue(this.#original);
  }

  /** Compare both source XML trees, including unknown elements and attributes. Only values of explicitly
   * allowed top-level scalar fields may differ. The XML declaration describes file encoding.
   */
  matchesSourceExcept(other: ConfigXml<C>, allowedScalar: (key: string) => boolean): boolean {
    const sourceTree = (xml: ConfigXml<C>) => {
      const text = withoutBom(readText(xml.#source, xml.#encoding));
      const nodes = orderedParser.parse(text) as XmlNode[];
      const root = nodes.find((node) => Object.hasOwn(node, this.codec.name))!;
      root[this.codec.name] = childNodes(root, this.codec.name).flatMap((node) => {
        const name = Object.keys(node).find(allowedScalar);
        if (!name) return [node];
        // Preserve attributes, comments and nested extension elements, including their values.
        const opaque = childNodes(node, name).filter((child) => !('#text' in child));
        if (opaque.length || node[':@']) return [{ ...node, [name]: opaque }];
        return [];
      });
      return nodes.filter((node) => !('?xml' in node));
    };
    return isDeepStrictEqual(sourceTree(this), sourceTree(other));
  }

  encode(config: t.TypeOf<C>): Buffer {
    if (!this.hasChanged(config)) return Buffer.from(this.#source);
    const source = readText(this.#source, this.#encoding);
    const nodes = orderedParser.parse(withoutBom(source)) as XmlNode[];
    const edited = patchChildren(
      nodes,
      this.codec.name,
      [this.encodeValue(this.#original)],
      [this.encodeValue(config)],
      this.codec,
    );
    const root = edited.find((node) => Object.hasOwn(node, this.codec.name));
    if (root && needsXsiNamespace([root])) {
      putAttribute(root, '@_xmlns:xsi', xmlns['@_xmlns:xsi']);
    }
    const text = builder.build(edited) as string;
    assertRoundTrip(config, decodeValue(this.codec, text), this.codec.name);
    return writeText((source.startsWith('\ufeff') ? '\ufeff' : '') + text, this.#encoding);
  }
}

export const encodeNewConfigXml = <C extends t.Mixed>(
  codec: C,
  config: t.TypeOf<C>,
  fieldOrder: readonly string[],
  encodeValue: C['encode'] = codec.encode,
): Buffer => {
  return buildConfigXml(codec, config, encodeValue(config) as XmlFields, fieldOrder);
};

function buildConfigXml(
  codec: t.Mixed,
  config: unknown,
  encoded: XmlFields,
  fieldOrder: readonly string[],
): Buffer {
  const ordered: XmlFields = { ...xmlns };
  for (const field of fieldOrder) ordered[field] = encoded[field];
  const root = patchNode({ [codec.name]: [] }, codec.name, {}, { ...ordered, ...encoded }, codec);
  const text = `<?xml version="1.0" encoding="utf-8"?>\n${builder.build([root])}`;
  assertRoundTrip(config, decodeValue(codec, text), codec.name);
  return Buffer.from(text);
}

/** Encode only fields decoded from live registers. Unobserved properties retain NovaLCT defaults on load. */
export function encodeObservedConfigXml(codec: t.Mixed, fields: XmlFields): Buffer {
  const encodeFields = (parent: t.Mixed, values: XmlFields): XmlFields =>
    Object.fromEntries(
      Object.entries(values)
        .filter(([, value]) => value !== undefined)
        .map(([name, value]) => {
          if (name.startsWith('@_')) return [name, value];
          const field = childCodec(parent, name);
          if (!field) throw new TypeError(`Unknown property: ${parent.name}.${name}`);
          if (name === 'DriverChipType' && typeof value === 'number')
            return [name, encodeChipTypeXml(value)];
          if (
            Array.isArray(value) &&
            value.length &&
            value.every((item) => isFields(item)) &&
            'type' in field
          ) {
            return [name, value.map((item) => encodeFields(field.type as t.Mixed, item))];
          }
          if (isFields(value) && !(value instanceof Uint8Array) && !(value instanceof Date)) {
            const subtype =
              'selectXmlSubtype' in field && typeof field.selectXmlSubtype === 'function'
                ? field.selectXmlSubtype(value['@_xsi:type'])
                : field;
            return [name, encodeFields(subtype ?? field, value)];
          }
          return [name, field.encode(value)];
        }),
    );
  return buildConfigXml(codec, fields, encodeFields(codec, fields), []);
}
