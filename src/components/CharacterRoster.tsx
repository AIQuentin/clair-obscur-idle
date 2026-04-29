"use client";
import { useGameStore } from "@/game/store";
import { CHARACTERS } from "@/game/characters";
import { FamilyTree } from "./FamilyTree";

export function CharacterRoster() {
  const characters = useGameStore((s) => s.characters);

  return (
    <section className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl text-gold-bright">Compagnons</h2>
        <p className="mt-1 text-sm text-ink-200/70">
          Sept héros canoniques. Tous présents pour l'Expédition 33.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CHARACTERS.map((c) => {
            const st = characters[c.id];
            if (!st) return null;
            return (
              <li
                key={c.id}
                className={`rounded border p-4 transition ${
                  st.unlocked
                    ? "border-ink-500/40 bg-ink-800/60"
                    : "border-ink-700 bg-ink-900/60 opacity-60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-full font-serif text-xl"
                    style={{
                      backgroundColor: c.color + "33",
                      color: c.color,
                      border: `1px solid ${c.color}55`,
                    }}
                  >
                    {c.initials}
                  </span>
                  <div>
                    <div className="font-serif text-lg text-ink-50">
                      {c.name}
                      {!st.alive && (
                        <span className="ml-2 text-xs text-fragment">
                          (dans le registre)
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] uppercase tracking-widest text-ink-200/50">
                      {c.title}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm italic text-ink-200/70">
                  {st.unlocked ? c.description : "Inconnu pour l'instant."}
                </p>
                {st.unlocked && (
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-ink-200/60">
                    <span className="rounded bg-ink-700/60 px-2 py-0.5">
                      Niv. {st.level}
                    </span>
                    <span className="rounded bg-ink-700/60 px-2 py-0.5">
                      ❤ {Math.round(st.espoir)} / {c.espoirMax}
                    </span>
                    {c.traits.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-ink-500/40 px-2 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h2 className="font-serif text-2xl text-gold-bright">
          Arbre généalogique
        </h2>
        <p className="mt-1 text-sm text-ink-200/70">
          Famille Dessendre — peintres réels — et leurs alliés dans la Peinture.
        </p>
        <div className="mt-4 overflow-x-auto rounded border border-ink-500/40 bg-ink-900/60">
          <FamilyTree />
        </div>
      </div>
    </section>
  );
}
