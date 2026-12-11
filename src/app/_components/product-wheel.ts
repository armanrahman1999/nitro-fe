import type { CSSProperties } from "react";

// Each stop locates the bottom center of the can on the desktop and phone artboards.
const stops = [
  { x: 204.11, y: 834, width: 167.655, phoneX: 29, phoneY: 210, phoneWidth: 47 },
  { x: 566.1, y: 834, width: 198, phoneX: 89, phoneY: 244, phoneWidth: 66 },
  { x: 960, y: 879.55, width: 256.621, phoneX: 187.5, phoneY: 310, phoneWidth: 104 },
  { x: 1388.28, y: 834, width: 198, phoneX: 286, phoneY: 244, phoneWidth: 66 },
  { x: 1720.63, y: 834, width: 167.655, phoneX: 346, phoneY: 210, phoneWidth: 47 },
];

export function wrapPosition(position: number) {
  return ((position % stops.length) + stops.length) % stops.length;
}

export function wheelStyle(position: number) {
  const slot = wrapPosition(position);
  const index = Math.floor(slot);
  const fraction = slot - index;
  const from = stops[index];
  const to = stops[(index + 1) % stops.length];
  const blend = (start: number, end: number) => start + (end - start) * fraction;
  const wrapping = index === stops.length - 1;
  function horizontal(start: number, end: number, frameWidth: number) {
    if (!wrapping) return blend(start, end);
    // Continue past the edge by half a slot before switching to the opposite edge.
    const travel = frameWidth + end - start + frameWidth / stops.length;
    return fraction < 0.5 ? start + fraction * travel : end - (1 - fraction) * travel;
  }
  const scale = blend(from.width, to.width) / stops[2].width;
  return {
    "--x": `${horizontal(from.x, to.x, 1920) / 19.2}cqw`,
    "--y": `${blend(from.y, to.y) / 19.2}cqw`,
    "--scale": scale,
    "--phone-x": `${horizontal(from.phoneX, to.phoneX, 375) / 3.75}cqw`,
    "--phone-y": `${blend(from.phoneY, to.phoneY) / 3.75}cqw`,
    "--phone-scale": blend(from.phoneWidth, to.phoneWidth) / stops[2].phoneWidth,
    "--phone-caption-opacity": Math.max(0, 1 - Math.abs(slot - 2)),
    zIndex: Math.round(scale * 100),
  } as CSSProperties;
}
