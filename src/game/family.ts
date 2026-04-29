import type { FamilyLink, FamilyNode } from "./types";

// Arbre généalogique : Famille Dessendre (peintres réels) + alliés dans la Peinture.
// La cartographie est volontairement légèrement simplifiée par rapport au lore complet
// pour rester lisible dans l'UI.

export const FAMILY_NODES: FamilyNode[] = [
  // Famille Dessendre (réelle)
  {
    id: "renoir",
    name: "Renoir",
    role: "Le Curateur — patriarche",
    alive: true,
    faction: "dessendre",
  },
  {
    id: "aline",
    name: "Aline",
    role: "La Peintresse — matriarche",
    alive: true,
    faction: "dessendre",
  },
  {
    id: "verso_aine",
    name: "Verso (l'aîné)",
    role: "Premier-né, disparu jeune",
    alive: false,
    faction: "dessendre",
  },
  {
    id: "clea",
    name: "Clea",
    role: "Sœur — la Sectoriale",
    alive: true,
    faction: "dessendre",
  },
  {
    id: "alicia",
    name: "Alicia",
    role: "Fille cadette — refugiée dans la Peinture",
    characterId: "maelle",
    alive: true,
    faction: "dessendre",
  },

  // Vie dans la Peinture (Lumière)
  {
    id: "gustave",
    name: "Gustave",
    role: "Ingénieur — frère adoptif d'Alicia",
    characterId: "gustave",
    alive: true,
    faction: "lumière",
  },
  {
    id: "sophie",
    name: "Sophie",
    role: "Fiancée de Gustave — Gommée",
    alive: false,
    faction: "lumière",
  },
  {
    id: "lune",
    name: "Lune",
    role: "Érudite — compagne d'expédition",
    characterId: "lune",
    alive: true,
    faction: "lumière",
  },
  {
    id: "sciel",
    name: "Sciel",
    role: "Cartomancienne — compagne d'expédition",
    characterId: "sciel",
    alive: true,
    faction: "lumière",
  },

  // Compagnons étranges
  {
    id: "verso_compagnon",
    name: "Verso (compagnon)",
    role: "Étranger — lié à la famille",
    characterId: "verso",
    alive: true,
    faction: "peinture",
  },
  {
    id: "monoco",
    name: "Monoco",
    role: "Gestral — guerrier rallié",
    characterId: "monoco",
    alive: true,
    faction: "gestral",
  },
  {
    id: "esquie",
    name: "Esquie",
    role: "Créature ailée — porteuse",
    characterId: "esquie",
    alive: true,
    faction: "peinture",
  },
];

export const FAMILY_LINKS: FamilyLink[] = [
  // Couple Dessendre
  { from: "renoir", to: "aline", kind: "spouse" },
  // Enfants
  { from: "renoir", to: "verso_aine", kind: "parent" },
  { from: "aline", to: "verso_aine", kind: "parent" },
  { from: "renoir", to: "clea", kind: "parent" },
  { from: "aline", to: "clea", kind: "parent" },
  { from: "renoir", to: "alicia", kind: "parent" },
  { from: "aline", to: "alicia", kind: "parent" },
  { from: "verso_aine", to: "clea", kind: "sibling" },
  { from: "verso_aine", to: "alicia", kind: "sibling" },
  { from: "clea", to: "alicia", kind: "sibling" },

  // Lien entre l'aîné et son écho dans la Peinture
  { from: "verso_aine", to: "verso_compagnon", kind: "compagnon" },

  // Famille adoptive d'Alicia dans la Peinture
  { from: "alicia", to: "gustave", kind: "adopted" },
  { from: "gustave", to: "sophie", kind: "fiancé" },

  // Compagnons d'expédition (liens d'amitié)
  { from: "alicia", to: "lune", kind: "compagnon" },
  { from: "alicia", to: "sciel", kind: "compagnon" },
  { from: "alicia", to: "monoco", kind: "compagnon" },
  { from: "alicia", to: "esquie", kind: "compagnon" },
  { from: "alicia", to: "verso_compagnon", kind: "compagnon" },
];

// Layout en grille pour le rendu SVG (colonne, ligne) — choisi à la main
// pour rester lisible et symbolique.
export const FAMILY_LAYOUT: Record<string, { col: number; row: number }> = {
  // Génération parents
  renoir: { col: 2, row: 0 },
  aline: { col: 4, row: 0 },
  // Génération enfants
  verso_aine: { col: 1, row: 2 },
  clea: { col: 3, row: 2 },
  alicia: { col: 5, row: 2 },
  // Adoption / fiancé (ligne suivante)
  gustave: { col: 6, row: 4 },
  sophie: { col: 7, row: 4 },
  // Compagnons (autour d'Alicia)
  lune: { col: 4, row: 4 },
  sciel: { col: 5, row: 5 },
  verso_compagnon: { col: 1, row: 4 },
  monoco: { col: 3, row: 5 },
  esquie: { col: 0, row: 5 },
};
