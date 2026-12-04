import path from 'node:path';

import { AutoAdjustRefreshRateTypeEnum as Rate } from '@novastar/native/AutoAdjustRefreshRateType';

import { GetRateFromRateType, SetVariousScanBdRefreshRate } from './HWAccessorCalculator';
import { loadScanBoardConfig } from './configs';

describe('NovaLCT refresh-rate modes', () => {
  it('uses the base rate and the integer group offset for all 104 published modes', () => {
    const modes = Object.entries(Rate).filter(
      (entry): entry is [string, Rate] => typeof entry[1] === 'number',
    );
    expect(modes).toHaveLength(104);
    for (const [name, code] of modes) {
      const [, hz, adjustment] = name.split('_');
      const sign = adjustment?.startsWith('N') ? -1 : 1;
      const difference = adjustment ? Number(adjustment.slice(1)) / 100 : 0;
      expect(GetRateFromRateType(code)).toBe(Number(hz) + sign * difference);
    }
    expect(GetRateFromRateType(15 as Rate)).toBe(60);
    expect(GetRateFromRateType(129 as Rate)).toBe(60);
  });

  it('produces exactly one parameter record per numeric mode through the smart configuration path', () => {
    const [property] = loadScanBoardConfig(
      path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx'),
    );
    const records = SetVariousScanBdRefreshRate(property, true);
    expect(records.map((record) => record.AdjustRateType)).toEqual(
      Object.values(Rate).filter((value) => typeof value === 'number'),
    );
  });
});
