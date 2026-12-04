// Automatically generated
import type * as t from 'io-ts';
import { type XMLSubtype, type XMLSubtypeOutput, xmlSubtypeUnion } from '../../lib/common';
import { DecodeChipParamBase as Base } from '../DecodeChipParamBase';
import { Chip5958DecodeParam } from '../Chip5958DecodeParam';
import { ChipCFD2138SDecodeParam } from '../ChipCFD2138SDecodeParam';
import { ChipCFD2138SPCDecodeParam } from '../ChipCFD2138SPCDecodeParam';
import { ChipD7266NDDecodeParam } from '../ChipD7266NDDecodeParam';
import { ChipDP32019DecodeParam } from '../ChipDP32019DecodeParam';
import { ChipDP32019NDDecodeParam } from '../ChipDP32019NDDecodeParam';
import { ChipDP32020DecodeParam } from '../ChipDP32020DecodeParam';
import { ChipDP32020NDDecodeParam } from '../ChipDP32020NDDecodeParam';
import { ChipDP32020x2DecodeParam } from '../ChipDP32020x2DecodeParam';
import { ChipDP32129DecodeParam } from '../ChipDP32129DecodeParam';
import { ChipDP32129NDDecodeParam } from '../ChipDP32129NDDecodeParam';
import { ChipDecode138NDDecodeParam } from '../ChipDecode138NDDecodeParam';
import { ChipDecodeDicrectCodeNDParam } from '../ChipDecodeDicrectCodeNDParam';
import { ChipFM7239DecodeParam } from '../ChipFM7239DecodeParam';
import { ChipFM7519DecodeParam } from '../ChipFM7519DecodeParam';
import { ChipFM7519NDDecodeParam } from '../ChipFM7519NDDecodeParam';
import { ChipHX6016DecodeParam } from '../ChipHX6016DecodeParam';
import { ChipHX6016NDDecodeParam } from '../ChipHX6016NDDecodeParam';
import { ChipHX6158HDecodeParam } from '../ChipHX6158HDecodeParam';
import { ChipHX6158HNDDecodeParam } from '../ChipHX6158HNDDecodeParam';
import { ChipHX6158HNEWNDDecodeParam } from '../ChipHX6158HNEWNDDecodeParam';
import { ChipHX6258HNDDecodeParam } from '../ChipHX6258HNDDecodeParam';
import { ChipICND2013NDDecodeParam } from '../ChipICND2013NDDecodeParam';
import { ChipICND2018NDDecodeParam } from '../ChipICND2018NDDecodeParam';
import { ChipIcn2013DecodeParam } from '../ChipIcn2013DecodeParam';
import { ChipLS9708CommonDecodeParam } from '../ChipLS9708CommonDecodeParam';
import { ChipLS9708NDCommonDecodeParam } from '../ChipLS9708NDCommonDecodeParam';
import { ChipLS9716CommonDecodeParam } from '../ChipLS9716CommonDecodeParam';
import { ChipLS9716NDCommonDecodeParam } from '../ChipLS9716NDCommonDecodeParam';
import { ChipLS9735DecodeParam } from '../ChipLS9735DecodeParam';
import { ChipLS9737DecodeParam } from '../ChipLS9737DecodeParam';
import { ChipMBI5981DecodeParam } from '../ChipMBI5981DecodeParam';
import { ChipMBI5981NDDecodeParam } from '../ChipMBI5981NDDecodeParam';
import { ChipMBI5986DecodeParam } from '../ChipMBI5986DecodeParam';
import { ChipMBI5986NDDecodeParam } from '../ChipMBI5986NDDecodeParam';
import { ChipMBI5988DecodeParam } from '../ChipMBI5988DecodeParam';
import { ChipMBI5988NDDecodeParam } from '../ChipMBI5988NDDecodeParam';
import { ChipMBS7986DecodeParam } from '../ChipMBS7986DecodeParam';
import { ChipRT5958DecodeParam } from '../ChipRT5958DecodeParam';
import { ChipRT5958NDDecodeParam } from '../ChipRT5958NDDecodeParam';
import { ChipRT59X2NDDecodeParam } from '../ChipRT59X2NDDecodeParam';
import { ChipSM5368DecodeParam } from '../ChipSM5368DecodeParam';
import { ChipSM5368NDDecodeParam } from '../ChipSM5368NDDecodeParam';
import { ChipTA5013DecodeParam } from '../ChipTA5013DecodeParam';
import { ChipVB5628DecodeParam } from '../ChipVB5628DecodeParam';
import { ChipVB5658DecodeParam } from '../ChipVB5658DecodeParam';
export type {
  Chip5958DecodeParam,
  ChipCFD2138SDecodeParam,
  ChipCFD2138SPCDecodeParam,
  ChipD7266NDDecodeParam,
  ChipDP32019DecodeParam,
  ChipDP32019NDDecodeParam,
  ChipDP32020DecodeParam,
  ChipDP32020NDDecodeParam,
  ChipDP32020x2DecodeParam,
  ChipDP32129DecodeParam,
  ChipDP32129NDDecodeParam,
  ChipDecode138NDDecodeParam,
  ChipDecodeDicrectCodeNDParam,
  ChipFM7239DecodeParam,
  ChipFM7519DecodeParam,
  ChipFM7519NDDecodeParam,
  ChipHX6016DecodeParam,
  ChipHX6016NDDecodeParam,
  ChipHX6158HDecodeParam,
  ChipHX6158HNDDecodeParam,
  ChipHX6158HNEWNDDecodeParam,
  ChipHX6258HNDDecodeParam,
  ChipICND2013NDDecodeParam,
  ChipICND2018NDDecodeParam,
  ChipIcn2013DecodeParam,
  ChipLS9708CommonDecodeParam,
  ChipLS9708NDCommonDecodeParam,
  ChipLS9716CommonDecodeParam,
  ChipLS9716NDCommonDecodeParam,
  ChipLS9735DecodeParam,
  ChipLS9737DecodeParam,
  ChipMBI5981DecodeParam,
  ChipMBI5981NDDecodeParam,
  ChipMBI5986DecodeParam,
  ChipMBI5986NDDecodeParam,
  ChipMBI5988DecodeParam,
  ChipMBI5988NDDecodeParam,
  ChipMBS7986DecodeParam,
  ChipRT5958DecodeParam,
  ChipRT5958NDDecodeParam,
  ChipRT59X2NDDecodeParam,
  ChipSM5368DecodeParam,
  ChipSM5368NDDecodeParam,
  ChipTA5013DecodeParam,
  ChipVB5628DecodeParam,
  ChipVB5658DecodeParam,
};
const variants = {
  Chip5958DecodeParam,
  ChipCFD2138SDecodeParam,
  ChipCFD2138SPCDecodeParam,
  ChipD7266NDDecodeParam,
  ChipDP32019DecodeParam,
  ChipDP32019NDDecodeParam,
  ChipDP32020DecodeParam,
  ChipDP32020NDDecodeParam,
  ChipDP32020x2DecodeParam,
  ChipDP32129DecodeParam,
  ChipDP32129NDDecodeParam,
  ChipDecode138NDDecodeParam,
  ChipDecodeDicrectCodeNDParam,
  ChipFM7239DecodeParam,
  ChipFM7519DecodeParam,
  ChipFM7519NDDecodeParam,
  ChipHX6016DecodeParam,
  ChipHX6016NDDecodeParam,
  ChipHX6158HDecodeParam,
  ChipHX6158HNDDecodeParam,
  ChipHX6158HNEWNDDecodeParam,
  ChipHX6258HNDDecodeParam,
  ChipICND2013NDDecodeParam,
  ChipICND2018NDDecodeParam,
  ChipIcn2013DecodeParam,
  ChipLS9708CommonDecodeParam,
  ChipLS9708NDCommonDecodeParam,
  ChipLS9716CommonDecodeParam,
  ChipLS9716NDCommonDecodeParam,
  ChipLS9735DecodeParam,
  ChipLS9737DecodeParam,
  ChipMBI5981DecodeParam,
  ChipMBI5981NDDecodeParam,
  ChipMBI5986DecodeParam,
  ChipMBI5986NDDecodeParam,
  ChipMBI5988DecodeParam,
  ChipMBI5988NDDecodeParam,
  ChipMBS7986DecodeParam,
  ChipRT5958DecodeParam,
  ChipRT5958NDDecodeParam,
  ChipRT59X2NDDecodeParam,
  ChipSM5368DecodeParam,
  ChipSM5368NDDecodeParam,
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
