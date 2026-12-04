import fs from 'node:fs';

import { SystemParameterConfig } from '@novastar/native/SystemParameterConfig';

import { ConfigXml, encodeNewConfigXml } from './ConfigXml';
import { writeConfigFile } from './writeConfigFile';

// Avoid expanding large Base64 sections into JavaScript arguments in the native XML encoder.
const encodeSystemValue = ({ ScreenCfgInfo, SyncVideoData, ...config }: SystemParameterConfig) => ({
  ...SystemParameterConfig.encode(config),
  ScreenCfgInfo: ScreenCfgInfo && Buffer.from(ScreenCfgInfo).toString('base64'),
  SyncVideoData: SyncVideoData && Buffer.from(SyncVideoData).toString('base64'),
});
const documents = new WeakMap<SystemParameterConfig, ConfigXml<typeof SystemParameterConfig>>();
const fieldOrder = [
  'ReduInfoList',
  'SacnBdProp',
  'ScreenCfgInfo',
  'CaptureScreenFrame',
  'SyncVideoData',
];

/**
 * Read SCFG XML into the native system configuration model. Keep the returned object to edit it in place.
 * @see `NovaLCT.exe`, `FrmSysConfigMode.DeserializeSysConfigFile`.
 */
export const decodeSystemConfig = (buffer: Buffer): SystemParameterConfig => {
  const document = new ConfigXml(SystemParameterConfig, buffer, encodeSystemValue);
  documents.set(document.value, document);
  return document.value;
};

/**
 * Read a NovaLCT `.scfg` file without changing its XML.
 * @see `NovaLCT.exe`, `FrmSysConfigMode.DeserializeSysConfigFile`.
 */
export const loadSystemConfig = (pathname: string): SystemParameterConfig =>
  decodeSystemConfig(fs.readFileSync(pathname));

/**
 * Encode changes to a loaded config in its original XML, preserving the other XML elements.
 * A new config object is serialized using the NovaLCT SCFG schema.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `SystemParameterConfigXmlSerializer.Get`.
 */
export const encodeSystemConfig = (config: SystemParameterConfig): Buffer =>
  documents.get(config)?.encode(config) ??
  encodeNewConfigXml(SystemParameterConfig, config, fieldOrder, encodeSystemValue);

/**
 * Encode the system configuration and write it to the specified `.scfg` path.
 * @see `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, `Form_LEDScreenConfig.SaveSystemConfig`.
 */
export const saveSystemConfig = (pathname: string, config: SystemParameterConfig): void => {
  writeConfigFile(pathname, encodeSystemConfig(config));
};
