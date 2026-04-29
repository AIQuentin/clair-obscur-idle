"use client";
import { useMemo, useState } from "react";
import { useGameStore } from "@/game/store";
import { ZONES, getZoneDef } from "@/game/zones";
import { CHARACTERS, getCharacterDef } from "@/game/characters";
import {
  durationModifier,
  maxParallelExpeditions,
} from "@/game/upgrades";
import { formatDuration, formatNumber } from "@/lib/format";
import { FINAL_EXPEDITION } from "@/game/constants";

export function ExpeditionPanel() {
  const upgrades = useGameStore((s) => s.upgrades);
  const characters = useGameStore((s) => s.characters);
  const expeditionsSent = useGameStore((s) => s.expeditionsSent);
  const active = useGameStore((s) => s.activeExpeditions);
  const chroma = useGameStore((s) => s.resources.chroma);
  const send = useGameStore((s) => s.sendExpedition);
  const ended = useGameStore((s) => s.ended);

  const [selectedZone, setSelectedZone] = useState<string | null>("lumiere");
  const [selectedChars, setSelectedChars] = useState<string[]>([]);

  const slotMax = maxParallelExpeditions(upgrades);
  const finalReady = expeditionsSent === FINAL_EXPEDITION - 1;

  const zoneList = useMemo(() => {
    return ZONES.filter((z) => {
      if (z.id === "atelier") return finalReady;
      return expeditionsSent >= z.unlockExpedition;
    });
  }, [expeditionsSent, finalReady]);

  const availableChars = CHARACTERS.filter((c) => {
    const st = characters[c.id];
    return st?.unlocked && st?.alive && !st?.inExpeditionId && st.espoir > 0;
  });

  const zone = selectedZone ? getZoneDef(selectedZone) : null;
  const adjustedDuration = zone
    ? Math.max(10, zone.durationSec * durationModifier(upgrades))
    : 0;

  const toggleChar = (id: string) => {
    setSelectedChars((arr) =>
      arr.includes(id)
        ? arr.filter((x) => x !== id)
        : arr.length < 4
          ? [...arr, id]
          : arr,
    );
  };

  const canSend =
    !ended &&
    !!zone &&
    selectedChars.length > 0 &&
    chroma >= zone.cost &&
    active.length < slotMax;

  const onSend = () => {
    if (!zone) return;
    if (send(zone.id, selectedChars)) {
      setSelectedChars([]);
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      {/* Zones */}
      <div>
        <h2 className="font-serif text-2xl text-gold-bright">Zones connues</h2>
        <p className="mt-1 text-sm text-ink-200/70">
          {active.length} / {slotMax} expéditions en cours.
        </p>
        <ul className="mt-4 space-y-3">
          {zoneList.map((z) => {
            const sel = selectedZone === z.id;
            return (
              <li key={z.id}>
                <button
                  onClick={() => setSelectedZone(z.id)}
                  className={`w-full rounded border bg-ink-800/60 p-4 text-left transition ${
                    sel
                      ? "border-gold/80"
                      : "border-ink-500/40 hover:border-ink-400/60"
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-lg text-ink-50">
                      {z.name}
                    </span>
                    <span className="text-xs text-ink-200/60">
                      {"★".repeat(z.difficulty)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm italic text-ink-200/70">
                    {z.flavor}
                  </p>
                  <p className="mt-2 text-xs text-ink-200/50">
                    Coût : {z.cost} Chroma · Durée :{" "}
                    {formatDuration(
                      Math.max(10, z.durationSec * durationModifier(upgrades)),
                    )}
                  </p>
                </button>
              </li>
            );
          })}
          {zoneList.length === 0 && (
            <li className="text-sm text-ink-200/60">
              Aucune zone accessible. Envoyez des expéditions pour découvrir le
              Continent.
            </li>
          )}
        </ul>
      </div>

      {/* Sélection équipe + lancement */}
      <div>
        <h2 className="font-serif text-2xl text-gold-bright">Équipe</h2>
        <p className="mt-1 text-sm text-ink-200/70">
          Choisissez de 1 à 4 compagnons disponibles.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {availableChars.map((c) => {
            const st = characters[c.id];
            const sel = selectedChars.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  onClick={() => toggleChar(c.id)}
                  className={`w-full rounded border bg-ink-800/60 px-3 py-2 text-left transition ${
                    sel
                      ? "border-gold/80"
                      : "border-ink-500/40 hover:border-ink-400/60"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full font-serif text-sm"
                      style={{
                        backgroundColor: c.color + "33",
                        color: c.color,
                        border: `1px solid ${c.color}55`,
                      }}
                    >
                      {c.initials}
                    </span>
                    <div>
                      <div className="font-serif text-sm text-ink-50">
                        {c.name}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-ink-200/50">
                        Niv. {st.level} · ❤ {Math.round(st.espoir)}
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
          {availableChars.length === 0 && (
            <li className="col-span-2 text-sm text-ink-200/60">
              Personne n'est disponible. Laissez vos compagnons se reposer.
            </li>
          )}
        </ul>

        {zone && (
          <div className="mt-6 rounded border border-ink-500/40 bg-ink-800/60 p-4">
            <h3 className="font-serif text-lg text-ink-50">
              Préparer : {zone.name}
            </h3>
            <p className="mt-1 text-sm text-ink-200/70">
              {selectedChars.length} compagnon
              {selectedChars.length > 1 ? "s" : ""} sélectionné
              {selectedChars.length > 1 ? "s" : ""}.
            </p>
            <p className="mt-1 text-xs text-ink-200/50">
              Coût : {formatNumber(zone.cost)} Chroma · Durée :{" "}
              {formatDuration(adjustedDuration)} · Récompense estimée : ~
              {formatNumber(
                (zone.rewards.chromaMin + zone.rewards.chromaMax) / 2,
              )}{" "}
              Chroma
            </p>
            <button
              onClick={onSend}
              disabled={!canSend}
              className="mt-3 w-full rounded border border-gold/60 bg-ink-700/60 px-3 py-2 text-sm text-ink-50 transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
            >
              {ended
                ? "L'aventure est terminée."
                : zone.id === "atelier"
                  ? "Sceller l'Expédition 33"
                  : "Envoyer l'expédition"}
            </button>
          </div>
        )}

        {/* Expéditions actives */}
        <div className="mt-6">
          <h3 className="font-serif text-lg text-ink-50">
            Expéditions en cours
          </h3>
          <ul className="mt-3 space-y-2">
            {active.map((ex) => (
              <ActiveExpedition key={ex.id} expeditionId={ex.id} />
            ))}
            {active.length === 0 && (
              <li className="text-sm text-ink-200/50">— aucune en cours —</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ActiveExpedition({ expeditionId }: { expeditionId: string }) {
  const ex = useGameStore((s) =>
    s.activeExpeditions.find((e) => e.id === expeditionId),
  );
  const lastTick = useGameStore((s) => s.lastTickAt);
  if (!ex) return null;
  const z = getZoneDef(ex.zoneId);
  if (!z) return null;
  const total = ex.endsAt - ex.startedAt;
  const elapsed = Math.min(total, lastTick - ex.startedAt);
  const remainingSec = Math.max(0, (ex.endsAt - lastTick) / 1000);
  const pct = Math.min(100, (elapsed / total) * 100);
  const names = ex.characterIds
    .map((id) => getCharacterDef(id)?.name)
    .filter(Boolean)
    .join(", ");
  return (
    <li className="rounded border border-ink-500/30 bg-ink-800/40 p-3">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-serif text-ink-50">
          #{ex.expeditionNumber} · {z.name}
        </span>
        <span className="text-xs text-ink-200/60">
          {formatDuration(remainingSec)}
        </span>
      </div>
      <div className="mt-1 text-xs text-ink-200/60">{names}</div>
      <div className="mt-2 h-1.5 overflow-hidden rounded bg-ink-700">
        <div
          className="h-full bg-gold/70 transition-[width] duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  );
}
