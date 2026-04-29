"use client";
import { useGameStore } from "@/game/store";
import { formatNumber } from "@/lib/format";
import { FINAL_EXPEDITION } from "@/game/constants";

export function Header() {
  const paintressNumber = useGameStore((s) => s.paintressNumber);
  const expeditionsSent = useGameStore((s) => s.expeditionsSent);
  const resources = useGameStore((s) => s.resources);

  return (
    <header className="sticky top-0 z-30 border-b border-ink-500/40 bg-ink-900/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-6 py-4">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-4xl text-gold-bright">
            {paintressNumber}
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-ink-200/70">
            La Peintresse
          </span>
        </div>
        <div className="text-xs text-ink-200/60">
          Expédition <span className="text-ink-100">{expeditionsSent}</span> /{" "}
          {FINAL_EXPEDITION}
        </div>
        <div className="ml-auto flex items-center gap-5 text-sm">
          <Resource label="Chroma" value={resources.chroma} color="text-chroma" />
          <Resource label="Lumina" value={resources.lumina} color="text-lumina" />
          <Resource
            label="Fragments"
            value={resources.fragments}
            color="text-fragment"
          />
        </div>
      </div>
    </header>
  );
}

function Resource({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex flex-col items-end leading-tight">
      <span className={`font-serif text-lg ${color}`}>
        {formatNumber(value)}
      </span>
      <span className="text-[10px] uppercase tracking-[0.25em] text-ink-200/50">
        {label}
      </span>
    </div>
  );
}
