// Constantes globales du jeu.

export const SAVE_KEY = "clair-obscur-idle:save:v1";
export const SAVE_VERSION = 1;

// Cycle Peintresse : compteur qui démarre à 100 et atteint 33 à la 67e expédition.
export const PAINTRESS_START = 100;
export const PAINTRESS_END = 33;
export const FINAL_EXPEDITION = 67; // PAINTRESS_START - PAINTRESS_END

// Économie de base.
export const BASE_CHROMA_PER_SEC = 0.1;
export const MAX_RECENT_REPORTS = 24;

// Tic principal (en ms côté UI ; logique en secondes).
export const TICK_MS = 1000;

// Limite de hors-ligne créditée (évite les abus).
export const MAX_OFFLINE_HOURS = 8;

// Régen Espoir au repos par minute (niveau Infirmerie 0).
export const BASE_ESPOIR_REGEN_PER_MIN = 1;
