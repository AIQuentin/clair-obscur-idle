"use client";
import { useState } from "react";
import { useGameStore } from "@/game/store";
import type { ExpeditionReport } from "@/game/types";
import { getCharacterDef } from "@/game/characters";
import { CombatLog } from "./CombatLog";
import { formatNumber } from "@/lib/format";

const OUTCOME_LABEL = {
  success: "Succès",
  partial: "Succès partiel",
  failure: "Échec",
  catastrophe: "Catastrophe",
} as const;

const OUTCOME_COLOR = {
  success: "text-gold-bright",
  partial: "text-gold/80",
  failure: "text-ink-200",
  catastrophe: "text-fragment",
} as const;

export function NarrativeFeed() {
  const reports = useGameStore((s) => s.recentReports);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="space-y-4">
      <header>
        <h2 className="font-serif text-2xl text-gold-bright">
          Chroniques du Bureau
        </h2>
        <p className="mt-1 text-sm text-ink-200/70">
          Chaque rapport est consigné. Cliquez pour lire le détail des combats.
        </p>
      </header>

      <ul className="space-y-3">
        {reports.length === 0 && (
          <li className="rounded border border-ink-500/30 bg-ink-800/40 p-4 text-sm italic text-ink-200/60">
            Le registre est encore vide. Lancez une première expédition.
          </li>
        )}
        {reports.map((r) => (
          <ReportRow
            key={r.id}
            report={r}
            open={openId === r.id}
            onToggle={() => setOpenId((cur) => (cur === r.id ? null : r.id))}
          />
        ))}
      </ul>
    </section>
  );
}

function ReportRow({
  report,
  open,
  onToggle,
}: {
  report: ExpeditionReport;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="rounded border border-ink-500/30 bg-ink-800/40">
      <button
        onClick={onToggle}
        className="flex w-full items-baseline justify-between px-4 py-3 text-left"
      >
        <div>
          <div className="font-serif text-base text-ink-50">
            #{report.expeditionNumber} · {report.zoneName}
          </div>
          <div className="text-xs text-ink-200/60">
            {report.characterIds
              .map((id) => getCharacterDef(id)?.name)
              .filter(Boolean)
              .join(", ")}
          </div>
        </div>
        <span
          className={`text-xs uppercase tracking-widest ${OUTCOME_COLOR[report.outcome]}`}
        >
          {OUTCOME_LABEL[report.outcome]}
        </span>
      </button>
      {open && (
        <div className="border-t border-ink-500/30 px-4 py-3 text-sm">
          <p className="italic text-ink-100/90">{report.narrative}</p>
          <p className="mt-2 text-xs text-ink-200/60">
            Compteur Peintresse au moment du retour : {report.paintressNumber}.
          </p>
          <CombatLog lines={report.combatLog} />
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-200/70">
            <span>+{formatNumber(report.rewards.chroma)} Chroma</span>
            <span>+{formatNumber(report.rewards.lumina)} Lumina</span>
            {report.rewards.fragments > 0 && (
              <span className="text-fragment">
                +{report.rewards.fragments} Fragment
              </span>
            )}
          </div>
          {report.damages.some((d) => d.died) && (
            <p className="mt-2 text-xs text-fragment">
              ✦ Une perte est consignée dans le registre.
            </p>
          )}
        </div>
      )}
    </li>
  );
}
