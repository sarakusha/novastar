import fs from 'fs';

import { ScanBoardProperty } from '@novastar/native/ScanBoardProperty';
import { SystemParameterConfig } from '@novastar/native/SystemParameterConfig';
import Zip from 'adm-zip';
import { type X2jOptions, XMLParser } from 'fast-xml-parser';
import { isLeft } from 'fp-ts/lib/Either.js';
import * as t from 'io-ts';

import { SendParam } from './ScanBdRecordNoSendParams';
import { decodeScannerBinData } from './ScannerBinData';

const options: X2jOptions = {
  ignoreAttributes: false,
  parseTagValue: false,
};

const parser = new XMLParser(options);

const makeCfgParser =
  <C extends t.Mixed>(codec: C) =>
  (data: Buffer): t.TypeOf<C> => {
    const cfg = parser.parse(data);
    const { decode } = t.exact(t.type({ [codec.name]: codec }));
    const res = decode(cfg);
    if (isLeft(res)) {
      throw new TypeError(
        res.left
          .map(({ context, message }) => {
            const location = context
              .map(({ key }) => key)
              .filter(Boolean)
              .join('.');
            return `${location}: ${message ?? 'Invalid value'}`;
          })
          .join('\n'),
      );
    }
    return res.right[codec.name];
  };

const systemParameterParser = makeCfgParser(SystemParameterConfig);

const scanboardParser = makeCfgParser(ScanBoardProperty);

/**
 * *.scfg
 * @param pathname
 */
export const loadSystemConfig = (pathname: string): SystemParameterConfig => {
  const data = fs.readFileSync(pathname);
  return systemParameterParser(data);
};

/**
 * *.rcfgx
 * @param pathname
 */
export const loadScanBoardConfig = (
  pathname: string,
): readonly [ScanBoardProperty, SendParam[]] => {
  const zip = new Zip(pathname);
  const [xmlData, binData] = zip.getEntries().map((entry) => zip.readFile(entry));
  if (!xmlData) throw new Error('Invalid archive');
  const xml = scanboardParser(xmlData);
  const params: SendParam[] = binData ? decodeScannerBinData(binData) : [];
  return [xml, params];
};

export { decodeScreenConfig, loadScreenConfig } from './screenConfigFile';
export type { ScrConfig } from './screenConfigFile';
