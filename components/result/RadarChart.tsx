"use client";

import { CONSTITUTIONS } from "@/data/constitutions";
import { ALL_AXES, type AxisId } from "@/types/question";
import type { AxisScore } from "@/types/scoring";

interface Props {
  scores: AxisScore;
  size?: number;
}

export function RadarChart({ scores, size = 320 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 56;
  const axes = ALL_AXES;
  const N = axes.length;

  const angleFor = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N;
  const point = (i: number, r: number) => {
    const a = angleFor(i);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  };

  // Polygon for actual scores
  const polyPoints = axes
    .map((axis, i) => {
      const r = (scores[axis] / 100) * radius;
      const [x, y] = point(i, r);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  // Concentric grid (25/50/75/100)
  const gridLevels = [0.25, 0.5, 0.75, 1.0];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block mx-auto">
      {gridLevels.map((lvl) => {
        const pts = axes
          .map((_, i) => {
            const [x, y] = point(i, lvl * radius);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ");
        return (
          <polygon
            key={lvl}
            points={pts}
            fill="none"
            stroke="#e8dcc2"
            strokeWidth={1}
          />
        );
      })}

      {axes.map((_, i) => {
        const [x, y] = point(i, radius);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#e8dcc2"
            strokeWidth={1}
          />
        );
      })}

      <polygon
        points={polyPoints}
        fill="rgba(185, 122, 87, 0.28)"
        stroke="#b97a57"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {axes.map((axis, i) => {
        const [px, py] = point(i, radius * 1.18);
        const label = CONSTITUTIONS[axis as AxisId].nameJa.replace(/[（(].*$/, "");
        return (
          <text
            key={axis}
            x={px}
            y={py}
            fontSize={10}
            fill="#5a4a3a"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {label}
          </text>
        );
      })}

      {axes.map((axis, i) => {
        const r = (scores[axis] / 100) * radius;
        const [x, y] = point(i, r);
        return <circle key={axis} cx={x} cy={y} r={2.5} fill="#b97a57" />;
      })}
    </svg>
  );
}
