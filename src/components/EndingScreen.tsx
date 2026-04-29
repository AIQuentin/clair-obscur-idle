"use client";
import { useGameStore } from "@/game/store";
import { FINAL_EXPEDITION } from "@/game/constants";

const ENDINGS: {
  id: string;
  title: string;
  body: string;
  consequence: string;
}[] = [
  {
    id: "combat",
    title: "Affronter la Peintresse",
    body: "Maelle lève sa lame. Le tableau se déchire. La famille Dessendre se retrouve, et se brise. Lumière survit, mais sans certains noms. Le compteur s'arrête.",
    consequence:
      "L'humanité est sauvée — au prix de toute la famille. Personne ne peint plus.",
  },
  {
    id: "rejoindre",
    title: "Rester dans la Peinture",
    body: "Maelle choisit le tableau. Vous l'aidez à reprendre le pinceau de sa mère. La cité demeure, encore une saison. Et encore une.",
    consequence:
      "Le sursis est doux, mais il a une couleur étrange. Quelqu'un, dehors, attend toujours.",
  },
  {
    id: "detruire",
    title: "Détruire la Peinture",
    body: "Vous brûlez l'Atelier. Lumière s'éteint avec ses habitants. Dans le monde réel, une famille se reconnaît, en silence.",
    consequence:
      "Plus de Peintresse, plus de Gommage. Plus de Lumière non plus. Que des souvenirs.",
  },
];

export function EndingScreen() {
  const ended = useGameStore((s) => s.ended);
  const endingId = useGameStore((s) => s.endingId);
  const expeditionsSent = useGameStore((s) => s.expeditionsSent);
  const pickEnding = useGameStore((s) => s.pickEnding);
  const reset = useGameStore((s) => s.resetGame);

  // Affiche le choix final UNIQUEMENT après la 67e expédition résolue.
  const finalExpeditionDone = expeditionsSent >= FINAL_EXPEDITION;

  if (ended && endingId) {
    const e = ENDINGS.find((x) => x.id === endingId);
    if (!e) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/95 p-4">
        <div className="w-full max-w-2xl rounded border border-gold/60 bg-ink-800/95 p-8 shadow-2xl animate-fadeIn">
          <p className="text-xs uppercase tracking-[0.3em] text-ink-200/50">
            Fin
          </p>
          <h1 className="mt-2 font-serif text-3xl text-gold-bright">
            {e.title}
          </h1>
          <p className="mt-4 whitespace-pre-line font-serif text-base leading-relaxed text-ink-100">
            {e.body}
          </p>
          <p className="mt-4 text-sm italic text-ink-200/70">
            {e.consequence}
          </p>
          <button
            onClick={reset}
            className="mt-8 rounded border border-gold/60 bg-ink-700/60 px-4 py-2 font-serif text-sm text-ink-50 transition hover:border-gold"
          >
            Recommencer une chronique
          </button>
        </div>
      </div>
    );
  }

  if (!finalExpeditionDone) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink-900/85 p-4 backdrop-blur-sm">
      <div className="w-full max-w-3xl rounded border border-gold/60 bg-ink-800/95 p-8 shadow-2xl animate-fadeIn">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-200/50">
          Sommet du Monolithe
        </p>
        <h1 className="mt-2 font-serif text-3xl text-gold-bright">
          Le choix final
        </h1>
        <p className="mt-4 font-serif text-base leading-relaxed text-ink-100">
          L'expédition 33 est arrivée. Aline est devant vous. Renoir attend.
          Verso a parlé. Maelle sait. Sciel a tiré ses cartes une dernière
          fois. Esquie a posé l'expédition au sommet, puis s'est tue.
        </p>
        <p className="mt-3 italic text-ink-200/70">
          Vous tenez la plume. À vous d'écrire la fin.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {ENDINGS.map((e) => (
            <button
              key={e.id}
              onClick={() => pickEnding(e.id)}
              className="rounded border border-ink-500/40 bg-ink-700/50 p-4 text-left transition hover:border-gold/70"
            >
              <div className="font-serif text-lg text-gold-bright">
                {e.title}
              </div>
              <p className="mt-2 text-xs text-ink-200/70">{e.body}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
