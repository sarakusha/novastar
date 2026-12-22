import {
  isSimpleScreen,
  isStandardScreen,
  type LEDDisplayInfo,
  unassignedSenderIndex,
} from './common';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import { layoutCards } from './TopologyRegions';

export type CabinetPosition = {
  column: number;
  row: number;
  left: number;
  top: number;
  sender: number;
  port: number;
  card: number;
};

/** One physical address with zero-based grid coordinates and absolute layout pixels. */
export type ScreenCabinet = ReceivingCardTarget & {
  column: number;
  row: number;
  left: number;
  top: number;
  width: number;
  height: number;
};

function ranks(values: number[]) {
  return new Map([...new Set(values)].sort((a, b) => a - b).map((value, index) => [value, index]));
}

/**
 * List cabinets in layout order without device I/O. Empty grid cells are skipped.
 * Complex layouts without explicit grid indices use numeric X and Y order.
 * Each entry can be passed directly to single-card operations.
 * @see NovaLCT 5.9.4, Nova.LCT.GigabitSystem.HardwareCaculator.dll — HardwareDistributionCaculator.GetAllScanBoardAndGroupByScreen
 */
export function getScreenCabinets(screen: LEDDisplayInfo): ScreenCabinet[] {
  const entries = isSimpleScreen(screen)
    ? screen.PortScanBdInfoList
    : isStandardScreen(screen)
      ? screen.ScannerRegionList
      : screen.ScanBoardRegionInfoList;
  if (!entries?.length) return [];
  const cards = layoutCards(screen).filter(({ sender }) => sender !== unassignedSenderIndex);
  const columns = ranks(cards.map(({ x }) => x));
  const rows = ranks(cards.map(({ y }) => y));
  return cards.map(
    ({ sender, port, card: receivingCard, x: left, y: top, width, height, column, row }) => {
      const target = { sender, port, receivingCard };
      assertReceivingCardTarget(target);
      return {
        ...target,
        column: column ?? columns.get(left)!,
        row: row ?? rows.get(top)!,
        left,
        top,
        width,
        height,
      };
    },
  );
}

/** Look up one zero-based physical address, returning null when absent from the layout. */
export default function getCabinetPosition(
  screen: LEDDisplayInfo,
  sender: number,
  port: number,
  card: number,
): CabinetPosition | null {
  const cabinet = getScreenCabinets(screen).find(
    (entry) => entry.sender === sender && entry.port === port && entry.receivingCard === card,
  );
  if (!cabinet) return null;
  const { column, row, left, top } = cabinet;
  return { sender, port, card, column, row, left, top };
}
