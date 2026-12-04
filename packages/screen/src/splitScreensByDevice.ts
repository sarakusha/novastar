import { LEDDisplyTypeEnum } from '@novastar/native/LEDDisplyType';
import { ScreenDataInSoftSpace } from '@novastar/native/ScreenDataInSoftSpace';

import { unassignedSenderIndex } from './common';

/** Partition an integrated topology by physical sender as in NewScreenDataConvertor.GetDeviceScreenData. */
export default function splitScreensByDevice(screens: ScreenDataInSoftSpace[]) {
  const bySender = new Map<number, ScreenDataInSoftSpace[]>();
  const append = (sender: number, screen: ScreenDataInSoftSpace) => {
    const group = bySender.get(sender);
    if (group) group.push(screen);
    else bySender.set(sender, [screen]);
  };
  for (const screen of screens) {
    if (screen.ScrType === LEDDisplyTypeEnum.SimpleSingleType) {
      append(screen.DeviceID, screen);
    } else {
      const cabinets = screen.CabinetInDevice;
      const fallback = cabinets.find((cab) => cab.DevID !== unassignedSenderIndex)?.DevID ?? 0;
      const groups = new Map<number, typeof cabinets>();
      for (const cabinet of cabinets) {
        const sender =
          cabinet.DevID === unassignedSenderIndex &&
          screen.ScrType === LEDDisplyTypeEnum.StandardType
            ? fallback
            : cabinet.DevID;
        const group = groups.get(sender);
        if (group) group.push(cabinet);
        else groups.set(sender, [cabinet]);
      }
      for (const [sender, CabinetInDevice] of groups)
        append(sender, { ...screen, CabinetInDevice });
    }
  }
  return bySender;
}
