import type { AxisId } from "@/types/question";

const COLORS: Record<AxisId, { bg: string; ring: string; label: string }> = {
  liver:            { bg: "#7E8B6F", ring: "#5F6E52", label: "肝" },
  heart:            { bg: "#C97B5C", ring: "#A95E42", label: "心" },
  spleen:           { bg: "#D4A574", ring: "#B5874E", label: "脾" },
  lung:             { bg: "#D8C9B0", ring: "#A89A7E", label: "肺" },
  kidney:           { bg: "#5C5043", ring: "#3D3328", label: "腎" },
  qi_deficiency:    { bg: "#D4B585", ring: "#A88E5C", label: "気虚" },
  qi_stagnation:    { bg: "#B97A57", ring: "#8B5A3F", label: "気滞" },
  blood_deficiency: { bg: "#C9A0A0", ring: "#A57A7A", label: "血虚" },
  blood_stasis:     { bg: "#9B5C5C", ring: "#7A4242", label: "血瘀" },
  yin_deficiency:   { bg: "#E8C4A8", ring: "#B89A82", label: "陰虚" },
  yang_deficiency:  { bg: "#A0B5C4", ring: "#7A8FA0", label: "陽虚" },
  phlegm_dampness:  { bg: "#A8B5A0", ring: "#7E8E76", label: "痰湿" },
  damp_heat:        { bg: "#C95F4F", ring: "#9A4438", label: "湿熱" },
};

export function ConstitutionPlaceholder({ axis, size = 80 }: { axis: AxisId; size?: number }) {
  const { bg, ring, label } = COLORS[axis];
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={r} cy={r} r={r - 4} fill={bg} stroke={ring} strokeWidth={2} />
      <text
        x={r}
        y={r}
        fill="#fffbf2"
        fontSize={label.length === 1 ? size * 0.5 : size * 0.32}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {label}
      </text>
    </svg>
  );
}
