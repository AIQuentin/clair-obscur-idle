import type { CharacterDef } from "./types";

// Personnages canoniques de Clair Obscur : Expédition 33.
// Tous les héros listés ci-dessous sont débloqués AVANT l'Expédition 33 (la 67e),
// afin qu'ils puissent participer à la mission finale.

export const CHARACTERS: CharacterDef[] = [
  {
    id: "gustave",
    name: "Gustave",
    role: "ingénieur",
    title: "L'ingénieur de Lumière",
    description:
      "Frère adoptif d'Alicia. Bras prothétique de sa propre fabrication. Il croit encore qu'on peut réparer le monde.",
    unlockYear: 100,
    unlockExpedition: 0,
    baseStat: 10,
    espoirMax: 100,
    traits: ["Mentor", "Méthodique"],
    initials: "G",
    color: "#c8a45a",
  },
  {
    id: "maelle",
    name: "Maelle",
    role: "duelliste",
    title: "La lame de l'expédition",
    description:
      "Jeune escrimeuse au regard insondable. Son vrai nom est Alicia Dessendre. Elle ne le sait pas encore.",
    unlockYear: 100,
    unlockExpedition: 0,
    baseStat: 9,
    espoirMax: 90,
    traits: ["Téméraire", "Lien d'âme"],
    initials: "M",
    color: "#e6c989",
  },
  {
    id: "lune",
    name: "Lune",
    role: "érudite",
    title: "L'érudite",
    description:
      "Magie des éléments, érudition obsessionnelle des écrits anciens. Elle cherche un sens à la Peinture.",
    unlockYear: 95,
    unlockExpedition: 4,
    baseStat: 11,
    espoirMax: 95,
    traits: ["Érudite", "Pragmatique"],
    initials: "L",
    color: "#9bb6d9",
  },
  {
    id: "sciel",
    name: "Sciel",
    role: "cartomancienne",
    title: "La cartomancienne",
    description:
      "Lit l'avenir dans les cartes. A déjà perdu trop de monde pour craindre encore le Gommage.",
    unlockYear: 92,
    unlockExpedition: 8,
    baseStat: 10,
    espoirMax: 80,
    traits: ["Stoïque", "Visionnaire"],
    initials: "S",
    color: "#c87a7a",
  },
  {
    id: "verso",
    name: "Verso",
    role: "compagnon",
    title: "L'étranger",
    description:
      "Apparu sur le Continent comme s'il connaissait chaque pierre. Sa mémoire est plus longue que la vôtre.",
    unlockYear: 80,
    unlockExpedition: 22,
    baseStat: 13,
    espoirMax: 110,
    traits: ["Énigmatique", "Vétéran"],
    initials: "V",
    color: "#a8a8a8",
  },
  {
    id: "monoco",
    name: "Monoco",
    role: "gestral",
    title: "Le Gestral",
    description:
      "Guerrier d'une faction étrange du Continent. Combat avec une grâce qui rappelle des choses oubliées.",
    unlockYear: 70,
    unlockExpedition: 38,
    baseStat: 12,
    espoirMax: 105,
    traits: ["Honorable", "Fort"],
    initials: "Mo",
    color: "#8a6a3a",
  },
  {
    id: "esquie",
    name: "Esquie",
    role: "créature",
    title: "L'amie des cieux",
    description:
      "Créature ailée au cœur tendre. Comprend la peinture mieux que les peintres. Porte l'expédition là où nul ne peut aller.",
    unlockYear: 55,
    unlockExpedition: 52,
    baseStat: 9,
    espoirMax: 130,
    traits: ["Bienveillante", "Voyageuse"],
    initials: "E",
    color: "#cfe7ff",
  },
];

export function getCharacterDef(id: string): CharacterDef | undefined {
  return CHARACTERS.find((c) => c.id === id);
}
