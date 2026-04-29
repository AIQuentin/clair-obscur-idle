"use client";
import { useState } from "react";
import { GameTick } from "@/components/GameTick";
import { Header } from "@/components/Header";
import { TabNav, type TabId } from "@/components/TabNav";
import { BureauPanel } from "@/components/BureauPanel";
import { ExpeditionPanel } from "@/components/ExpeditionPanel";
import { CharacterRoster } from "@/components/CharacterRoster";
import { NarrativeFeed } from "@/components/NarrativeFeed";
import { ChoiceModal } from "@/components/ChoiceModal";
import { EndingScreen } from "@/components/EndingScreen";
import { useGameStore } from "@/game/store";

export default function HomePage() {
  const [tab, setTab] = useState<TabId>("expeditions");
  const hydrated = useGameStore((s) => s.hydrated);
  const reset = useGameStore((s) => s.resetGame);

  return (
    <main className="min-h-screen">
      <GameTick />
      {hydrated && (
        <>
          <Header />
          <TabNav active={tab} onChange={setTab} />
          <div className="mx-auto max-w-6xl px-6 py-8">
            {tab === "bureau" && <BureauPanel />}
            {tab === "expeditions" && <ExpeditionPanel />}
            {tab === "compagnons" && <CharacterRoster />}
            {tab === "chroniques" && <NarrativeFeed />}
          </div>
          <footer className="mx-auto max-w-6xl px-6 py-6 text-xs text-ink-200/40">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Effacer la sauvegarde et recommencer une chronique ?",
                  )
                )
                  reset();
              }}
              className="hover:text-fragment"
            >
              Effacer la sauvegarde
            </button>
            <span className="ml-3">·</span>
            <span className="ml-3">
              Lumière Éternelle — fan project, sans affiliation à Sandfall
              Interactive.
            </span>
          </footer>
          <ChoiceModal />
          <EndingScreen />
        </>
      )}
      {!hydrated && (
        <div className="grid min-h-screen place-items-center">
          <p className="font-serif text-xl text-ink-200/60 animate-slowPulse">
            Le Bureau s'éveille…
          </p>
        </div>
      )}
    </main>
  );
}
