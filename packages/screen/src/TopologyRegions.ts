import MaxValue from '@novastar/native/MaxValue';
import type { SimpleLEDDisplayInfo } from '@novastar/native/SimpleLEDDisplayInfo';
import SystemAddress from '@novastar/native/SystemAddress';
import { ZoomTypeEnum } from '@novastar/native/ZoomType';

import {
  isComplexScreen,
  isHorizontalConnection,
  isLeftConnection,
  isSimpleScreen,
  isStandardScreen,
  isTopConnection,
  type LEDDisplayInfo,
} from './common';

export type Rect = { x: number; y: number; width: number; height: number };
export type TopologyCard = Rect & {
  column?: number;
  row?: number;
  sender: number;
  port: number;
  card: number;
  scale: number;
  input?: number;
  offset?: { x: number; y: number };
  areaOffset?: { x: number; y: number };
  inputOrigin?: Rect;
  source?: Rect;
};

export function checked(value: number, name: string, min = 0, max = 65535): number {
  if (!Number.isInteger(value) || value < min || value > max)
    throw new RangeError(`Invalid topology ${name}: ${value}`);
  return value;
}

export function bounds(items: readonly Rect[]): Rect {
  if (!items.length) throw new RangeError('Empty topology region');
  let left = Infinity;
  let top = Infinity;
  let right = 0;
  let bottom = 0;
  for (const item of items) {
    left = Math.min(left, item.x);
    top = Math.min(top, item.y);
    right = Math.max(right, item.x + item.width);
    bottom = Math.max(bottom, item.y + item.height);
  }
  return { x: left, y: top, width: right - left, height: bottom - top };
}

function simpleCards(screen: SimpleLEDDisplayInfo): TopologyCard[] {
  const width = screen.PixelColsInScanBd;
  const height = screen.PixelRowsInScanBd;
  const cards: TopologyCard[] = [];
  const occupied = new Set<string>();
  const cols = checked(screen.ScanBdCols ?? 0, 'cabinet columns', 1);
  const rows = checked(screen.ScanBdRows ?? 0, 'cabinet rows', 1);
  if ((screen.PortCols ?? 0) * (screen.PortRows ?? 0) !== screen.PortScanBdInfoList.length)
    throw new RangeError('Simple screen port grid does not match port count');
  for (const p of screen.PortScanBdInfoList) {
    const startX = checked(p.ScanBdBegColNo ?? 0, 'start column', 0, cols - 1);
    const startY = checked(p.ScanBdBegRowNo ?? 0, 'start row', 0, rows - 1);
    const columns = checked(p.ScanBdEndColNo ?? 0, 'end column', startX + 1, cols) - startX;
    const lines = checked(p.ScanBdEndRowNo ?? 0, 'end row', startY + 1, rows) - startY;
    checked(columns * lines, 'cabinets on a port', 1, MaxValue.MAX_PORT_LOADED_COUNT);
    const connect = p.ConnectType ?? 0;
    checked(connect, 'connection pattern', 0, 7);
    for (let row = 0; row < lines; row += 1) {
      for (let col = 0; col < columns; col += 1) {
        const pos = `${startX + col}/${startY + row}`;
        if (occupied.has(pos)) throw new Error('Overlapping simple screen port regions');
        occupied.add(pos);
        const horizontal = isHorizontalConnection(connect);
        const c = isLeftConnection(connect) ? col : columns - 1 - col;
        const r = isTopConnection(connect) ? row : lines - 1 - row;
        const [major, minor, count] = horizontal ? [r, c, columns] : [c, r, lines];
        const card = major * count + (major % 2 ? count - 1 - minor : minor);
        cards.push({
          column: startX + col,
          row: startY + row,
          sender: screen.SenderIndex ?? 0,
          port: p.PortIndex ?? 0,
          card,
          x: (screen.X ?? 0) + (startX + col) * width,
          y: (screen.Y ?? 0) + (startY + row) * height,
          width,
          height,
          scale: 0,
        });
      }
    }
  }
  if (cards.length !== cols * rows) throw new Error('Incomplete simple screen grid');
  return cards;
}

/** Layout pixels before the hardware zoom transformation.
 * @see NovaLCT 5.9.4, Nova.LCT.GigabitSystem.HardwareCaculator.dll — HardwareDistributionCaculator.GetAllScanBoardAndGroupByScreen
 */
export function layoutCards(screen: LEDDisplayInfo): TopologyCard[] {
  if (isSimpleScreen(screen)) return simpleCards(screen);
  if (!isStandardScreen(screen) && !isComplexScreen(screen))
    throw new TypeError('Unknown topology screen type');
  const standard = isStandardScreen(screen);
  const regions = standard ? screen.ScannerRegionList : screen.ScanBoardRegionInfoList;
  const cards: TopologyCard[] = [];
  for (const [index, r] of regions.entries()) {
    if (
      standard &&
      (r.SenderIndex === SystemAddress.SENDER_BROADCAST_ADDRESS ||
        (r.Width === 0 && r.Height === 0 && !(r.SenderIndex || r.PortIndex || r.ConnectIndex)))
    )
      continue;
    const columns = standard && screen.ScanBoardCols;
    cards.push({
      row: r.RowIndexInScreen ?? (columns ? Math.floor(index / columns) : undefined),
      column: r.ColIndexInScreen ?? (columns ? index % columns : undefined),
      input: r.DVIIndex,
      offset: screen.DVIOffest?.[r.DVIIndex],
      // StandardLEDDisplayInfo.GetPortAreaInfo reads slots 0, 1, 2 and 4 for inputs 1–4.
      areaOffset: standard
        ? screen.DVIOffest?.[r.DVIIndex === 4 ? 4 : r.DVIIndex - 1]
        : screen.DVIOffest?.[r.DVIIndex],
      sender: r.SenderIndex ?? 0,
      port: r.PortIndex ?? 0,
      card: r.ConnectIndex ?? 0,
      x: r.X ?? 0,
      y: r.Y ?? 0,
      width: r.Width,
      height: r.Height,
      scale: 0,
    });
  }
  return cards;
}

/** HardwareDistributionCaculator.GetAllScanBoardAndGroupByScreen and ZoomScanBoard. */
export function screenCards(screen: LEDDisplayInfo): TopologyCard[] {
  if (
    isStandardScreen(screen) &&
    screen.ScannerRegionList.length !== screen.ScanBoardRows * screen.ScanBoardCols
  )
    throw new RangeError('Invalid standard screen grid');
  const cards = layoutCards(screen);
  if (!isSimpleScreen(screen)) {
    const groups = new Map<number, TopologyCard[]>();
    for (const card of cards) {
      const input = card.input ?? 0;
      if (!groups.has(input)) groups.set(input, []);
      groups.get(input)!.push(card);
    }
    for (const group of groups.values()) {
      const inputOrigin = bounds(group);
      for (const card of group) card.inputOrigin = inputOrigin;
    }
  }
  if (!cards.length) throw new Error('Screen contains no receiving cards');
  const origin = isComplexScreen(screen) ? bounds(cards) : { x: screen.X ?? 0, y: screen.Y ?? 0 };
  const adjust = screen.ScrAdjustParams;
  const xZoom = checked(adjust?.ScreenXZoomType ?? 0, 'X zoom type', 0, 2);
  const yZoom = checked(adjust?.ScreenYZoomType ?? 0, 'Y zoom type', 0, 2);
  for (const card of cards) {
    if (xZoom || yZoom)
      card.source = { x: card.x, y: card.y, width: card.width, height: card.height };
    if (xZoom === ZoomTypeEnum.Enlarge)
      card.x =
        origin.x +
        Math.trunc((card.x - origin.x) / checked(adjust?.ScreenXScale ?? 1, 'X scale', 1));
    if (yZoom === ZoomTypeEnum.Enlarge)
      card.y =
        origin.y +
        Math.trunc((card.y - origin.y) / checked(adjust?.ScreenYScale ?? 1, 'Y scale', 1));
    card.scale = (xZoom ? 0x10 : 0) + (yZoom ? 0x40 : 0) + (xZoom || yZoom ? 5 : 0);
    checked(card.x, 'cabinet X');
    checked(card.y, 'cabinet Y');
    checked(card.width, 'cabinet width', 1);
    checked(card.height, 'cabinet height', 1);
    checked(card.x + card.width, 'cabinet right');
    checked(card.y + card.height, 'cabinet bottom');
    checked(card.card, 'connection index', 0, MaxValue.MAX_PORT_LOADED_COUNT - 1);
  }
  return cards;
}
