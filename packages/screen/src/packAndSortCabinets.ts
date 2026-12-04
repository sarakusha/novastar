import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';
import sortBy from 'lodash/sortBy.js';

import { unassignedSenderIndex } from './common';

/**
 * ScreenInfoAccessor:NewSoftSpaceReadCompeleteCallBack
 */
export default function packAndSortCabinets(
  sections: Map<number, ScreenDataInSoftSpace[]>,
): ScreenDataInSoftSpace[] {
  const screens = new Map<string, ScreenDataInSoftSpace>();
  for (const [sender, items] of sections) {
    for (const item of items) {
      if (!item.UUID) throw new TypeError('Unknown screen UUID');
      if (item.ScrType === LEDDisplyTypeEnum.SimpleSingleType) {
        screens.set(item.UUID, { ...item, DeviceID: sender });
      } else {
        const cabinets = item.CabinetInDevice.map((cabinet) => ({
          ...cabinet,
          DevID:
            item.ScrType === LEDDisplyTypeEnum.StandardType &&
            cabinet.DevID === unassignedSenderIndex
              ? unassignedSenderIndex
              : sender,
        }));
        const previous = screens.get(item.UUID);
        if (previous) previous.CabinetInDevice.push(...cabinets);
        else screens.set(item.UUID, { ...item, CabinetInDevice: cabinets });
      }
    }
  }
  for (const screen of screens.values()) {
    screen.CabinetInDevice = sortBy(screen.CabinetInDevice, ['YPos', 'XPos']);
  }
  return sortBy(Array.from(screens.values()), 'ScreenIndex');
}
