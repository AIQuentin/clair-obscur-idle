"use client";
import { useEffect } from "react";
import { useGameStore } from "@/game/store";
import { TICK_MS } from "@/game/constants";

// Composant invisible : démarre l'hydratation et le tick côté client.
export function GameTick() {
  const hydrate = useGameStore((s) => s.hydrate);
  const tick = useGameStore((s) => s.tick);
  const hydrated = useGameStore((s) => s.hydrated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    const id = window.setInterval(() => tick(Date.now()), TICK_MS);
    return () => window.clearInterval(id);
  }, [hydrated, tick]);

  return null;
}
