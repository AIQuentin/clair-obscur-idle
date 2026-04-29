import type { ZoneDef } from "./types";

// Zones du Continent — chacune se débloque à un palier d'expédition.
// La dernière, l'Atelier, n'est accessible qu'à partir de l'expédition 67 (la finale).

export const ZONES: ZoneDef[] = [
  {
    id: "lumiere",
    name: "Faubourgs de Lumière",
    flavor:
      "Le port de la cité, exposé au Continent. Premiers pas, premières pertes.",
    difficulty: 1,
    durationSec: 60,
    cost: 30,
    unlockExpedition: 0,
    rewards: {
      chromaMin: 60,
      chromaMax: 120,
      luminaMin: 2,
      luminaMax: 6,
      fragmentChance: 0,
    },
  },
  {
    id: "berges",
    name: "Berges du Reflet",
    flavor:
      "Là où la mer cesse d'être de l'eau. Les vagues se figent quand on les regarde.",
    difficulty: 2,
    durationSec: 180,
    cost: 120,
    unlockExpedition: 4,
    rewards: {
      chromaMin: 200,
      chromaMax: 360,
      luminaMin: 8,
      luminaMax: 16,
      fragmentChance: 0.05,
    },
  },
  {
    id: "foret",
    name: "Forêt de l'Effacement",
    flavor:
      "Les arbres oublient leurs propres branches. Marcher trop loin, c'est s'oublier soi-même.",
    difficulty: 3,
    durationSec: 360,
    cost: 320,
    unlockExpedition: 14,
    rewards: {
      chromaMin: 500,
      chromaMax: 850,
      luminaMin: 18,
      luminaMax: 32,
      fragmentChance: 0.2,
    },
  },
  {
    id: "ruines",
    name: "Ruines de Maison",
    flavor:
      "Quelqu'un a vécu ici. Quelqu'un dont vous ne vous souvenez pas, mais qui vous a peint.",
    difficulty: 4,
    durationSec: 600,
    cost: 700,
    unlockExpedition: 30,
    rewards: {
      chromaMin: 1100,
      chromaMax: 1800,
      luminaMin: 35,
      luminaMax: 60,
      fragmentChance: 0.4,
    },
  },
  {
    id: "toile",
    name: "Toile Peinte",
    flavor:
      "Le pinceau hésite encore. Chaque pas y défait un trait, ou en ajoute un.",
    difficulty: 5,
    durationSec: 900,
    cost: 1500,
    unlockExpedition: 50,
    rewards: {
      chromaMin: 2200,
      chromaMax: 3400,
      luminaMin: 60,
      luminaMax: 100,
      fragmentChance: 0.6,
    },
  },
  {
    id: "atelier",
    name: "Atelier de la Peintresse",
    flavor:
      "Le sommet du Monolithe. Aucun expéditionnaire n'en est jamais revenu.",
    difficulty: 6,
    durationSec: 1500,
    cost: 3000,
    unlockExpedition: 67, // débloquée pour la 67e expédition uniquement
    rewards: {
      chromaMin: 0,
      chromaMax: 0,
      luminaMin: 0,
      luminaMax: 0,
      fragmentChance: 0,
    },
  },
];

export function getZoneDef(id: string): ZoneDef | undefined {
  return ZONES.find((z) => z.id === id);
}
