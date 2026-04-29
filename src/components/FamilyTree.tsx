"use client";
import {
  FAMILY_LAYOUT,
  FAMILY_LINKS,
  FAMILY_NODES,
} from "@/game/family";
import type { FamilyLink } from "@/game/types";

const COL_W = 130;
const ROW_H = 110;
const PAD = 60;
const NODE_R = 34;

const FACTION_COLOR: Record<string, string> = {
  dessendre: "#c8a45a",
  lumière: "#e6c989",
  gestral: "#a87a48",
  peinture: "#9bb6d9",
};

const LINK_COLOR: Record<FamilyLink["kind"], string> = {
  parent: "#c8a45a",
  spouse: "#e6c989",
  sibling: "#7a6c4a",
  adopted: "#9bb6d9",
  fiancé: "#c87a7a",
  compagnon: "#6a8aa8",
};

const LINK_LABEL: Record<FamilyLink["kind"], string> = {
  parent: "parent",
  spouse: "époux",
  sibling: "fratrie",
  adopted: "adoption",
  fiancé: "fiancés",
  compagnon: "compagnon",
};

export function FamilyTree() {
  const cols = Math.max(...Object.values(FAMILY_LAYOUT).map((p) => p.col)) + 1;
  const rows = Math.max(...Object.values(FAMILY_LAYOUT).map((p) => p.row)) + 1;
  const width = cols * COL_W + PAD * 2;
  const height = rows * ROW_H + PAD * 2;

  const pos = (id: string) => {
    const p = FAMILY_LAYOUT[id];
    if (!p) return { x: PAD, y: PAD };
    return { x: PAD + p.col * COL_W, y: PAD + p.row * ROW_H };
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block min-w-[820px] font-serif"
    >
      {/* liens */}
      {FAMILY_LINKS.map((l, i) => {
        const a = pos(l.from);
        const b = pos(l.to);
        const color = LINK_COLOR[l.kind];
        const dash = l.kind === "compagnon" ? "4 4" : "0";
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={color}
            strokeOpacity={0.55}
            strokeWidth={l.kind === "spouse" ? 2.5 : 1.5}
            strokeDasharray={dash}
          />
        );
      })}

      {/* nœuds */}
      {FAMILY_NODES.map((n) => {
        const p = pos(n.id);
        const accent = FACTION_COLOR[n.faction];
        return (
          <g key={n.id}>
            <circle
              cx={p.x}
              cy={p.y}
              r={NODE_R}
              fill={n.alive ? "#1a1611" : "#0f0d0a"}
              stroke={accent}
              strokeOpacity={n.alive ? 1 : 0.45}
              strokeWidth={2}
            />
            <text
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              fontSize={14}
              fill={n.alive ? "#f5efe2" : "#7a7060"}
            >
              {n.name}
            </text>
            <text
              x={p.x}
              y={p.y + NODE_R + 16}
              textAnchor="middle"
              fontSize={10}
              fill="#a89a78"
            >
              {n.role}
            </text>
          </g>
        );
      })}

      {/* légende */}
      <g transform={`translate(${PAD}, ${height - PAD + 20})`}>
        {Object.entries(LINK_COLOR).map(([k, c], i) => (
          <g key={k} transform={`translate(${i * 110}, 0)`}>
            <line
              x1={0}
              y1={6}
              x2={20}
              y2={6}
              stroke={c}
              strokeWidth={2}
              strokeDasharray={k === "compagnon" ? "4 4" : "0"}
            />
            <text x={26} y={10} fontSize={10} fill="#a89a78">
              {LINK_LABEL[k as FamilyLink["kind"]]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
