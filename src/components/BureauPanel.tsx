"use client";
import { useGameStore } from "@/game/store";
import {
  UPGRADES,
  passiveChromaPerSec,
  upgradeCost,
} from "@/game/upgrades";
import { formatNumber } from "@/lib/format";

export function BureauPanel() {
  const upgrades = useGameStore((s) => s.upgrades);
  const chroma = useGameStore((s) => s.resources.chroma);
  const buy = useGameStore((s) => s.buyUpgrade);

  return (
    <section className="space-y-6">
      <header>
        <h2 className="font-serif text-2xl text-gold-bright">
          Le Bureau des Expéditions
        </h2>
        <p className="mt-1 text-sm text-ink-200/70">
          Génère passivement{" "}
          <span className="text-chroma">
            {passiveChromaPerSec(upgrades).toFixed(1)} Chroma/sec
          </span>
          . Améliore ses sections pour préparer de plus grandes missions.
        </p>
      </header>

      <ul className="grid gap-4 md:grid-cols-2">
        {UPGRADES.map((u) => {
          const lvl = upgrades[u.id] ?? 0;
          const max = lvl >= u.maxLevel;
          const cost = upgradeCost(u, lvl);
          const can = !max && chroma >= cost;
          return (
            <li
              key={u.id}
              className="rounded border border-ink-500/40 bg-ink-800/60 p-4"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-lg text-ink-50">{u.name}</h3>
                <span className="text-xs text-ink-200/60">
                  Niv. {lvl} / {u.maxLevel}
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-200/70">{u.description}</p>
              <p className="mt-2 text-xs text-gold/80">
                Effet actuel :{" "}
                {lvl > 0 ? u.effectLabel(lvl) : "— aucun encore —"}
              </p>
              {!max && (
                <p className="mt-1 text-xs text-ink-200/50">
                  Prochain palier : {u.effectLabel(lvl + 1)}
                </p>
              )}
              <button
                onClick={() => buy(u.id)}
                disabled={!can}
                className="mt-3 w-full rounded border border-gold/40 bg-ink-700/60 px-3 py-2 text-sm text-ink-50 transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                {max
                  ? "Pleinement amélioré"
                  : `Améliorer — ${formatNumber(cost)} Chroma`}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
