// Automatically generated
import type * as t from 'io-ts';
import { type XMLSubtype, type XMLSubtypeOutput, xmlSubtypeUnion } from '../../lib/common';
import { ChipAutoAdjustRefreshRateParamBase as Base } from '../ChipAutoAdjustRefreshRateParamBase';
import { ChipFM6565CEAutoRefreshRataParam } from '../ChipFM6565CEAutoRefreshRataParam';
import { ChipICN2065AutoRefreshRataParam } from '../ChipICN2065AutoRefreshRataParam';
import { ChipICND2055AutoRefreshRataParam } from '../ChipICND2055AutoRefreshRataParam';
import { ChipICND2165AutoRefreshRataParam } from '../ChipICND2165AutoRefreshRataParam';
import { ChipICND2168AutoRefreshRataParam } from '../ChipICND2168AutoRefreshRataParam';
import { ChipICND2169AutoRefreshRataParam } from '../ChipICND2169AutoRefreshRataParam';
import { ChipMBI5850AutoRefreshRataParam } from '../ChipMBI5850AutoRefreshRataParam';
import { ChipSCL8080AutoRefreshRataParam } from '../ChipSCL8080AutoRefreshRataParam';
export type {
  ChipFM6565CEAutoRefreshRataParam,
  ChipICN2065AutoRefreshRataParam,
  ChipICND2055AutoRefreshRataParam,
  ChipICND2165AutoRefreshRataParam,
  ChipICND2168AutoRefreshRataParam,
  ChipICND2169AutoRefreshRataParam,
  ChipMBI5850AutoRefreshRataParam,
  ChipSCL8080AutoRefreshRataParam,
};
const variants = {
  ChipFM6565CEAutoRefreshRataParam,
  ChipICN2065AutoRefreshRataParam,
  ChipICND2055AutoRefreshRataParam,
  ChipICND2165AutoRefreshRataParam,
  ChipICND2168AutoRefreshRataParam,
  ChipICND2169AutoRefreshRataParam,
  ChipMBI5850AutoRefreshRataParam,
  ChipSCL8080AutoRefreshRataParam,
};
export type ChipAutoAdjustRefreshRateParamBase = XMLSubtype<
  'ChipAutoAdjustRefreshRateParamBase',
  typeof Base,
  typeof variants
>;
export type ChipAutoAdjustRefreshRateParamBaseEncoded = XMLSubtypeOutput<
  'ChipAutoAdjustRefreshRateParamBase',
  typeof Base,
  typeof variants
>;
export const ChipAutoAdjustRefreshRateParamBase: t.Type<
  ChipAutoAdjustRefreshRateParamBase,
  ChipAutoAdjustRefreshRateParamBaseEncoded,
  unknown
> = xmlSubtypeUnion('ChipAutoAdjustRefreshRateParamBase', Base, variants);
