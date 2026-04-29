// Types centraux du jeu — toutes les structures partagées passent par ici.

export type ResourceKey = "chroma" | "lumina" | "fragments";

export type Resources = {
  chroma: number;
  lumina: number;
  fragments: number;
};

export type CharacterRole =
  | "ingénieur"
  | "duelliste"
  | "érudite"
  | "cartomancienne"
  | "compagnon"
  | "gestral"
  | "créature"
  | "antagoniste";

export interface CharacterDef {
  id: string;
  name: string;
  role: CharacterRole;
  title: string;
  description: string;
  unlockYear: number; // numéro de Peintresse à partir duquel le perso est recrutable
  unlockExpedition: number; // expédition mini avant déblocage
  unlockEventId?: string;
  baseStat: number; // contribution moyenne aux missions
  espoirMax: number;
  traits: string[];
  initials: string;
  color: string; // accent hex
}

export interface CharacterState {
  id: string;
  unlocked: boolean;
  alive: boolean;
  level: number;
  xp: number;
  espoir: number;
  inExpeditionId: string | null;
}

export interface ZoneDef {
  id: string;
  name: string;
  flavor: string;
  difficulty: number; // 1..6
  durationSec: number;
  cost: number; // chroma
  unlockExpedition: number;
  rewards: {
    chromaMin: number;
    chromaMax: number;
    luminaMin: number;
    luminaMax: number;
    fragmentChance: number;
  };
}

export interface UpgradeDef {
  id: string;
  name: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  // multiplicateur applique a baseCost: cost(level) = baseCost * costGrowth^(level)
  costGrowth: number;
  // texte décrivant l'effet d'un palier (level passé en arg, 1-indexé)
  effectLabel: (level: number) => string;
}

export type ExpeditionOutcome =
  | "success"
  | "partial"
  | "failure"
  | "catastrophe";

export interface Expedition {
  id: string;
  zoneId: string;
  characterIds: string[];
  startedAt: number; // ms epoch
  endsAt: number;
  resolved: boolean;
  expeditionNumber: number; // numéro chronologique (1..67)
  paintressNumber: number; // valeur du compteur AU MOMENT du départ
}

export interface ExpeditionReport {
  id: string;
  expeditionNumber: number;
  zoneId: string;
  zoneName: string;
  characterIds: string[];
  outcome: ExpeditionOutcome;
  rewards: Resources;
  combatLog: string[];
  narrative: string;
  damages: { characterId: string; espoirLost: number; died: boolean }[];
  timestamp: number;
  paintressNumber: number;
}

export interface NarrativeChoiceOption {
  id: string;
  label: string;
  description: string;
  consequence?: string;
  effects?: { setFlag?: string; addFragments?: number; addChroma?: number };
}

export interface NarrativeEventDef {
  id: string;
  title: string;
  body: string;
  trigger: (state: SnapshotForEvents) => boolean;
  options: NarrativeChoiceOption[];
  oneShot: boolean;
}

export interface SnapshotForEvents {
  expeditionsSent: number;
  paintressNumber: number;
  storyFlags: Record<string, boolean>;
  triggeredEvents: string[];
  characters: Record<string, CharacterState>;
  hasFragment: number;
}

export interface PendingChoice {
  eventId: string;
}

export interface FamilyNode {
  id: string;
  characterId?: string; // référence au personnage joueur si applicable
  name: string;
  role: string;
  alive: boolean;
  faction: "dessendre" | "lumière" | "gestral" | "peinture";
}

export interface FamilyLink {
  from: string;
  to: string;
  kind: "parent" | "spouse" | "sibling" | "adopted" | "fiancé" | "compagnon";
}

export interface SaveData {
  version: number;
  startedAt: number;
  lastTickAt: number;
  paintressNumber: number;
  expeditionsSent: number;
  ended: boolean;
  endingId: string | null;
  resources: Resources;
  characters: Record<string, CharacterState>;
  upgrades: Record<string, number>;
  activeExpeditions: Expedition[];
  recentReports: ExpeditionReport[];
  storyFlags: Record<string, boolean>;
  triggeredEvents: string[];
  pendingChoice: PendingChoice | null;
}
