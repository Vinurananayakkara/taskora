import type { CSSProperties } from 'react';

// [x %, y %, size px, tint, float seconds, behind the artwork]
const drops: [number, number, number, string, number, boolean?][] = [
  [27, 17, 34, '#72dde9', 7], [23, 34, 16, '#b9a6f2', 6], [29, 52, 48, '#91e9d0', 9],
  [25, 70, 12, '#f2a9ce', 5], [33, 8, 11, '#ffb18d', 6], [34, 74, 22, '#72dde9', 8],
  [71, 12, 20, '#f2a9ce', 6], [76, 30, 44, '#b9a6f2', 9], [70, 48, 14, '#ffb18d', 5],
  [74, 63, 28, '#72dde9', 7], [66, 77, 13, '#91e9d0', 6], [19, 55, 8, '#72dde9', 5],
  [81, 52, 9, '#f2a9ce', 5], [31, 29, 72, '#72dde9', 11, true], [68, 66, 64, '#b9a6f2', 10, true],
];

/** Glass-like droplets around the hero artwork; a few sit behind it for depth. */
export default function HeroWaterDrops() {
  return (
    <>
      {[true, false].map((behind) => (
        <div key={String(behind)} className={`hero-water-drops ${behind ? 'drops-behind' : ''}`} aria-hidden="true">
          {drops.filter((d) => Boolean(d[5]) === behind).map(([x, y, size, tint, time]) => (
            <i
              key={`${x}-${y}`}
              style={{ left: `${x}%`, top: `${y}%`, '--size': `${size}px`, '--tint': tint, '--time': `${time}s` } as CSSProperties}
            />
          ))}
        </div>
      ))}
    </>
  );
}
