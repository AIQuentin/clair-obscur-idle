import type { UpgradeDef } from "./types";

export const UPGRADES: UpgradeDef[] = [
  {
    id: "archives",
    name: "Salle des Archives",
    description: "Accroît la génération passive de Chroma du Bureau.",
    maxLevel: 5,
    baseCost: 100,
    costGrowth: 2.5,
    effectLabel: (lvl) => `+${(lvl * 0.2).toFixed(1)} Chroma/sec`,
  },
  {
    id: "cartographie",
    name: "Atelier de Cartographie",
    description: "Réduit la durée des expéditions.",
    maxLevel: 5,
    baseCost: 200,
    costGrowth: 2.5,
    effectLabel: (lvl) => `-${lvl * 10}% durée des missions`,
  },
  {
    id: "infirmerie",
    name: "Infirmerie",
    description: "Régénère plus vite l'Espoir des compagnons au repos.",
    maxLevel: 5,
    baseCost: 150,
    costGrowth: 2.4,
    effectLabel: (lvl) => `Régén Espoir ×${1 + lvl}`,
  },
  {
    id: "quartiers",
    name: "Quartiers",
    description: "Améliore le confort. Bonus de stats global +5% par niveau.",
    maxLevel: 5,
    baseCost: 300,
    costGrowth: 2.4,
    effectLabel: (lvl) => `+${lvl * 5}% performance d'équipe`,
  },
  {
    id: "briefing",
    name: "Salle de Briefing",
    description: "Permet de lancer plus d'expéditions simultanément.",
    maxLevel: 4,
    baseCost: 500,
    costGrowth: 3.0,
    effectLabel: (lvl) => `${1 + lvl} expéditions simultanées`,
  },
];

export function getUpgradeDef(id: string): UpgradeDef | undefined {
  return UPGRADES.find((u) => u.id === id);
}

export function upgradeCost(def: UpgradeDef, currentLevel: number): number {
  return Math.floor(def.baseCost * Math.pow(def.costGrowth, currentLevel));
}

// Helpers de lecture des bonus actifs.
export function passiveChromaPerSec(levels: Record<string, number>): number {
  const lvl = levels["archives"] ?? 0;
  return 0.1 + lvl * 0.2;
}

export function durationModifier(levels: Record<string, number>): number {
  const lvl = levels["cartographie"] ?? 0;
  return 1 - lvl * 0.1;
}

export function espoirRegenMultiplier(levels: Record<string, number>): number {
  const lvl = levels["infirmerie"] ?? 0;
  return 1 + lvl;
}

export function teamBonus(levels: Record<string, number>): number {
  const lvl = levels["quartiers"] ?? 0;
  return 1 + lvl * 0.05;
}

export function maxParallelExpeditions(
  levels: Record<string, number>,
): number {
  const lvl = levels["briefing"] ?? 0;
  return 1 + lvl;
}
