import { isLeft } from 'fp-ts/lib/Either.js';
import * as t from 'io-ts';

const xmlType = '@_xsi:type';
type ObjectCodec = t.Mixed & { readonly _A: object; readonly _O: object };
type Registry = Readonly<Record<string, ObjectCodec>>;

export type XMLSubtype<Name extends string, Base extends ObjectCodec, Variants extends Registry> =
  | (t.TypeOf<Base> & { [xmlType]?: Name })
  | {
      [Tag in keyof Variants & string]: t.TypeOf<Variants[Tag]> & { [xmlType]: Tag };
    }[keyof Variants & string];

export type XMLSubtypeOutput<
  Name extends string,
  Base extends ObjectCodec,
  Variants extends Registry,
> =
  | (t.OutputOf<Base> & { [xmlType]?: Name })
  | {
      [Tag in keyof Variants & string]: t.OutputOf<Variants[Tag]> & { [xmlType]: Tag };
    }[keyof Variants & string];

type XmlSubtypeCodec<Value, Output> = t.Type<Value, Output> & {
  /** Resolve the base or registered .NET XML subtype used by this codec. */
  selectXmlSubtype(tag: unknown): t.Mixed | undefined;
};

// Keep the discriminator even when an exact codec strips attributes it does not declare.
function preserveTag(value: Record<string, unknown>, tag: unknown) {
  return value[xmlType] === tag ? value : { ...value, [xmlType]: tag };
}

export function xmlSubtypeUnion<
  Name extends string,
  Base extends ObjectCodec,
  Variants extends Registry,
>(
  name: Name,
  base: Base,
  variants: Variants,
): XmlSubtypeCodec<XMLSubtype<Name, Base, Variants>, XMLSubtypeOutput<Name, Base, Variants>> {
  type Value = XMLSubtype<Name, Base, Variants>;
  type Output = XMLSubtypeOutput<Name, Base, Variants>;
  const selectCodec = (tag: unknown): t.Mixed | undefined => {
    if (tag === undefined || tag === name) return base;
    if (typeof tag === 'string' && Object.hasOwn(variants, tag)) return variants[tag];
    return undefined;
  };
  const tagError = (tag: unknown) =>
    typeof tag === 'string'
      ? `Unknown xsi:type ${JSON.stringify(tag)} for ${name}`
      : `Invalid xsi:type for ${name}`;

  const codec = new t.Type<Value, Output>(
    name,
    (value): value is Value =>
      t.UnknownRecord.is(value) && selectCodec(value[xmlType])?.is(value) === true,
    (value, context) => {
      if (!t.UnknownRecord.is(value)) return t.failure(value, context);
      const tag = value[xmlType];
      const codec = selectCodec(tag);
      if (!codec) {
        return t.failure(tag, t.appendContext(context, xmlType, t.string, tag), tagError(tag));
      }

      const decoded = codec.validate(value, context);
      return isLeft(decoded) ? decoded : t.success(preserveTag(decoded.right, tag) as Value);
    },
    (value: unknown) => {
      if (!t.UnknownRecord.is(value)) throw new TypeError(`Expected an object for ${name}`);
      const tag = value[xmlType];
      const codec = selectCodec(tag);
      if (!codec) throw new TypeError(tagError(tag));
      return preserveTag(codec.encode(value), tag) as Output;
    },
  );
  return Object.assign(codec, { selectXmlSubtype: selectCodec });
}
