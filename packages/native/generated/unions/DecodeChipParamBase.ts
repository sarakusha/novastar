// Automatically generated
import type * as t from 'io-ts';
import { type XMLSubtype, type XMLSubtypeOutput, xmlSubtypeUnion } from '../../lib/common';
import { DecodeChipParamBase as Base } from '../DecodeChipParamBase';
import { ChipCFD2138SDecodeParam } from '../ChipCFD2138SDecodeParam';
import { ChipDP32019DecodeParam } from '../ChipDP32019DecodeParam';
import { ChipDP32020DecodeParam } from '../ChipDP32020DecodeParam';
import { ChipDP32129DecodeParam } from '../ChipDP32129DecodeParam';
import { ChipFM7239DecodeParam } from '../ChipFM7239DecodeParam';
import { ChipFM7519DecodeParam } from '../ChipFM7519DecodeParam';
import { ChipHX6016DecodeParam } from '../ChipHX6016DecodeParam';
import { ChipHX6158HDecodeParam } from '../ChipHX6158HDecodeParam';
import { ChipLS9708CommonDecodeParam } from '../ChipLS9708CommonDecodeParam';
import { ChipLS9716CommonDecodeParam } from '../ChipLS9716CommonDecodeParam';
import { ChipLS9735DecodeParam } from '../ChipLS9735DecodeParam';
import { ChipLS9737DecodeParam } from '../ChipLS9737DecodeParam';
import { ChipMBI5981DecodeParam } from '../ChipMBI5981DecodeParam';
import { ChipMBI5986DecodeParam } from '../ChipMBI5986DecodeParam';
import { ChipMBI5988DecodeParam } from '../ChipMBI5988DecodeParam';
import { ChipRT5958DecodeParam } from '../ChipRT5958DecodeParam';
import { ChipSM5368DecodeParam } from '../ChipSM5368DecodeParam';
import { ChipTA5013DecodeParam } from '../ChipTA5013DecodeParam';
import { ChipVB5628DecodeParam } from '../ChipVB5628DecodeParam';
import { ChipVB5658DecodeParam } from '../ChipVB5658DecodeParam';
export type {
  ChipCFD2138SDecodeParam,
  ChipDP32019DecodeParam,
  ChipDP32020DecodeParam,
  ChipDP32129DecodeParam,
  ChipFM7239DecodeParam,
  ChipFM7519DecodeParam,
  ChipHX6016DecodeParam,
  ChipHX6158HDecodeParam,
  ChipLS9708CommonDecodeParam,
  ChipLS9716CommonDecodeParam,
  ChipLS9735DecodeParam,
  ChipLS9737DecodeParam,
  ChipMBI5981DecodeParam,
  ChipMBI5986DecodeParam,
  ChipMBI5988DecodeParam,
  ChipRT5958DecodeParam,
  ChipSM5368DecodeParam,
  ChipTA5013DecodeParam,
  ChipVB5628DecodeParam,
  ChipVB5658DecodeParam,
};
const variants = {
  ChipCFD2138SDecodeParam,
  ChipDP32019DecodeParam,
  ChipDP32020DecodeParam,
  ChipDP32129DecodeParam,
  ChipFM7239DecodeParam,
  ChipFM7519DecodeParam,
  ChipHX6016DecodeParam,
  ChipHX6158HDecodeParam,
  ChipLS9708CommonDecodeParam,
  ChipLS9716CommonDecodeParam,
  ChipLS9735DecodeParam,
  ChipLS9737DecodeParam,
  ChipMBI5981DecodeParam,
  ChipMBI5986DecodeParam,
  ChipMBI5988DecodeParam,
  ChipRT5958DecodeParam,
  ChipSM5368DecodeParam,
  ChipTA5013DecodeParam,
  ChipVB5628DecodeParam,
  ChipVB5658DecodeParam,
};
export type DecodeChipParamBase = XMLSubtype<'DecodeChipParamBase', typeof Base, typeof variants>;
export type DecodeChipParamBaseEncoded = XMLSubtypeOutput<
  'DecodeChipParamBase',
  typeof Base,
  typeof variants
>;
export const DecodeChipParamBase: t.Type<DecodeChipParamBase, DecodeChipParamBaseEncoded, unknown> =
  xmlSubtypeUnion('DecodeChipParamBase', Base, variants);
