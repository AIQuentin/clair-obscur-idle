"use client";

import { create } from "zustand";
import {
  BASE_ESPOIR_REGEN_PER_MIN,
  FINAL_EXPEDITION,
  MAX_OFFLINE_HOURS,
  MAX_RECENT_REPORTS,
  PAINTRESS_END,
  PAINTRESS_START,
  SAVE_VERSION,
} from "./constants";
import { CHARACTERS, getCharacterDef } from "./characters";
import { ZONES, getZoneDef } from "./zones";
import {
  UPGRADES,
  durationModifier,
  espoirRegenMultiplier,
  maxParallelExpeditions,
  passiveChromaPerSec,
  teamBonus,
  upgradeCost,
} from "./upgrades";
import { buildReport } from "./combat";
import { findTriggeredEvent, getEventDef } from "./events";
import { clearSave, loadSave, writeSave } from "./save";
import { randomSeed } from "@/lib/random";
import type {
  CharacterState,
  Expedition,
  ExpeditionReport,
  PendingChoice,
  Resources,
  SaveData,
  SnapshotForEvents,
} from "./types";

interface Store {
  hydrated: boolean;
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

  hydrate: () => void;
  tick: (nowMs: number) => void;
  sendExpedition: (zoneId: string, charIds: string[]) => boolean;
  buyUpgrade: (id: string) => boolean;
  resolveChoice: (optionId: string) => void;
  pickEnding: (endingId: string) => void;
  saveNow: () => void;
  resetGame: () => void;
}

function freshCharacters(): Record<string, CharacterState> {
  const out: Record<string, CharacterState> = {};
  for (const def of CHARACTERS) {
    out[def.id] = {
      id: def.id,
      unlocked: def.unlockExpedition === 0,
      alive: true,
      level: 1,
      xp: 0,
      espoir: def.espoirMax,
      inExpeditionId: null,
    };
  }
  return out;
}

function freshUpgrades(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const u of UPGRADES) out[u.id] = 0;
  return out;
}

function newSave(): SaveData {
  return {
    version: SAVE_VERSION,
    startedAt: Date.now(),
    lastTickAt: Date.now(),
    paintressNumber: PAINTRESS_START,
    expeditionsSent: 0,
    ended: false,
    endingId: null,
    resources: { chroma: 50, lumina: 0, fragments: 0 },
    characters: freshCharacters(),
    upgrades: freshUpgrades(),
    activeExpeditions: [],
    recentReports: [],
    storyFlags: {},
    triggeredEvents: [],
    pendingChoice: null,
  };
}

function snapshot(s: Store): SnapshotForEvents {
  return {
    expeditionsSent: s.expeditionsSent,
    paintressNumber: s.paintressNumber,
    storyFlags: s.storyFlags,
    triggeredEvents: s.triggeredEvents,
    characters: s.characters,
    hasFragment: s.resources.fragments,
  };
}

export const useGameStore = create<Store>((set, get) => ({
  hydrated: false,
  startedAt: 0,
  lastTickAt: 0,
  paintressNumber: PAINTRESS_START,
  expeditionsSent: 0,
  ended: false,
  endingId: null,
  resources: { chroma: 0, lumina: 0, fragments: 0 },
  characters: {},
  upgrades: {},
  activeExpeditions: [],
  recentReports: [],
  storyFlags: {},
  triggeredEvents: [],
  pendingChoice: null,

  hydrate: () => {
    const saved = loadSave() ?? newSave();
    // Crédit hors-ligne (passive uniquement, plafonné).
    const now = Date.now();
    const offlineSec = Math.min(
      Math.max(0, (now - saved.lastTickAt) / 1000),
      MAX_OFFLINE_HOURS * 3600,
    );
    const passive = passiveChromaPerSec(saved.upgrades);
    saved.resources.chroma += passive * offlineSec;
    saved.lastTickAt = now;

    set({
      hydrated: true,
      startedAt: saved.startedAt,
      lastTickAt: saved.lastTickAt,
      paintressNumber: saved.paintressNumber,
      expeditionsSent: saved.expeditionsSent,
      ended: saved.ended,
      endingId: saved.endingId,
      resources: saved.resources,
      characters: saved.characters,
      upgrades: saved.upgrades,
      activeExpeditions: saved.activeExpeditions,
      recentReports: saved.recentReports,
      storyFlags: saved.storyFlags,
      triggeredEvents: saved.triggeredEvents,
      pendingChoice: saved.pendingChoice,
    });

    // Au tout premier passage, déclenche l'event d'intro.
    const s = get();
    if (!s.pendingChoice && !s.triggeredEvents.includes("intro")) {
      const ev = findTriggeredEvent(snapshot(s));
      if (ev) set({ pendingChoice: { eventId: ev.id } });
    }
    get().saveNow();
  },

  tick: (now) => {
    const s = get();
    if (!s.hydrated || s.ended) return;
    const deltaSec = Math.max(0, (now - s.lastTickAt) / 1000);
    if (deltaSec < 0.05) return;

    const nextResources = { ...s.resources };
    nextResources.chroma += passiveChromaPerSec(s.upgrades) * deltaSec;

    // Régen espoir (uniquement pour les persos pas en expédition).
    const nextChars: Record<string, CharacterState> = { ...s.characters };
    const regenPerSec =
      (BASE_ESPOIR_REGEN_PER_MIN * espoirRegenMultiplier(s.upgrades)) / 60;
    for (const id in nextChars) {
      const ch = nextChars[id];
      if (!ch.alive || ch.inExpeditionId) continue;
      const def = getCharacterDef(id);
      const cap = def?.espoirMax ?? 100;
      nextChars[id] = {
        ...ch,
        espoir: Math.min(cap, ch.espoir + regenPerSec * deltaSec),
      };
    }

    // Résolution des expéditions terminées.
    const finished: Expedition[] = [];
    const stillRunning: Expedition[] = [];
    for (const ex of s.activeExpeditions) {
      if (ex.resolved) continue;
      if (now >= ex.endsAt) finished.push(ex);
      else stillRunning.push(ex);
    }

    let recent = s.recentReports;
    let triggeredAfter = s.triggeredEvents.slice();
    let storyFlagsAfter = { ...s.storyFlags };
    let pendingChoiceAfter = s.pendingChoice;

    for (const ex of finished) {
      const zone = getZoneDef(ex.zoneId);
      if (!zone) continue;
      const { report } = buildReport({
        expeditionNumber: ex.expeditionNumber,
        paintressNumber: ex.paintressNumber,
        charIds: ex.characterIds,
        zone,
        characters: nextChars,
        teamMultiplier: teamBonus(s.upgrades),
        seed: ex.startedAt + ex.endsAt,
      });
      // Appliquer récompenses
      nextResources.chroma += report.rewards.chroma;
      nextResources.lumina += report.rewards.lumina;
      nextResources.fragments += report.rewards.fragments;
      // Appliquer dégâts d'Espoir + morts éventuelles
      for (const dmg of report.damages) {
        const ch = nextChars[dmg.characterId];
        if (!ch) continue;
        const newEspoir = Math.max(0, ch.espoir - dmg.espoirLost);
        let alive = ch.alive;
        if (dmg.died) alive = false;
        nextChars[dmg.characterId] = {
          ...ch,
          espoir: newEspoir,
          alive,
          inExpeditionId: null,
          xp: ch.xp + (report.outcome === "success" ? 6 : 2),
        };
        // Level up simple : tous les 25 XP, +1 niveau
        const updated = nextChars[dmg.characterId];
        if (updated.xp >= updated.level * 25) {
          nextChars[dmg.characterId] = { ...updated, level: updated.level + 1 };
        }
      }
      recent = [report, ...recent].slice(0, MAX_RECENT_REPORTS);
    }

    // Gestion fin de jeu : si l'expédition finale a été lancée et résolue,
    // la fin se déclenche via pickEnding (depuis le UI). Ici on ne fait rien.

    // Déclenchement d'événements narratifs (un seul à la fois)
    if (!pendingChoiceAfter) {
      const snap: SnapshotForEvents = {
        expeditionsSent: s.expeditionsSent,
        paintressNumber: s.paintressNumber,
        storyFlags: storyFlagsAfter,
        triggeredEvents: triggeredAfter,
        characters: nextChars,
        hasFragment: nextResources.fragments,
      };
      const ev = findTriggeredEvent(snap);
      if (ev) {
        pendingChoiceAfter = { eventId: ev.id };
      }
    }

    // Déblocage progressif des persos selon expéditions envoyées.
    for (const def of CHARACTERS) {
      const ch = nextChars[def.id];
      if (!ch) continue;
      if (!ch.unlocked && s.expeditionsSent >= def.unlockExpedition) {
        // L'unlock effectif passe par les flags d'événement (recruited),
        // sauf pour les deux personnages de départ qui sont déjà unlocked.
        if (storyFlagsAfter[`${def.id}_recruited`] || def.unlockExpedition === 0) {
          nextChars[def.id] = { ...ch, unlocked: true };
        }
      }
    }

    set({
      lastTickAt: now,
      resources: nextResources,
      characters: nextChars,
      activeExpeditions: stillRunning,
      recentReports: recent,
      pendingChoice: pendingChoiceAfter,
      storyFlags: storyFlagsAfter,
      triggeredEvents: triggeredAfter,
    });

    // Auto-save léger toutes les ~5 sec (par tick on save de toute façon — c'est cheap)
    if (Math.floor(now / 5000) !== Math.floor(s.lastTickAt / 5000)) {
      get().saveNow();
    }
  },

  sendExpedition: (zoneId, charIds) => {
    const s = get();
    if (s.ended) return false;
    const zone = getZoneDef(zoneId);
    if (!zone) return false;
    if (s.expeditionsSent >= FINAL_EXPEDITION) return false;
    if (s.activeExpeditions.length >= maxParallelExpeditions(s.upgrades))
      return false;
    if (s.resources.chroma < zone.cost) return false;
    if (charIds.length === 0 || charIds.length > 4) return false;
    for (const id of charIds) {
      const ch = s.characters[id];
      if (!ch || !ch.alive || !ch.unlocked) return false;
      if (ch.inExpeditionId) return false;
      if (ch.espoir <= 0) return false;
    }
    if (zone.unlockExpedition > s.expeditionsSent) {
      // Cas spécial : la zone "atelier" se débloque pile sur la 67e
      if (
        !(zone.id === "atelier" && s.expeditionsSent === FINAL_EXPEDITION - 1)
      )
        return false;
    }

    const now = Date.now();
    const adjusted = Math.max(
      10,
      zone.durationSec * durationModifier(s.upgrades),
    );
    const exId = `ex_${now}_${randomSeed()}`;
    const expeditionNumber = s.expeditionsSent + 1;

    const newExpedition: Expedition = {
      id: exId,
      zoneId,
      characterIds: charIds,
      startedAt: now,
      endsAt: now + adjusted * 1000,
      resolved: false,
      expeditionNumber,
      paintressNumber: s.paintressNumber,
    };

    const newResources = { ...s.resources, chroma: s.resources.chroma - zone.cost };
    const newChars = { ...s.characters };
    for (const id of charIds) {
      newChars[id] = { ...newChars[id], inExpeditionId: exId };
    }

    set({
      activeExpeditions: [...s.activeExpeditions, newExpedition],
      resources: newResources,
      characters: newChars,
      expeditionsSent: expeditionNumber,
      paintressNumber: Math.max(PAINTRESS_END, PAINTRESS_START - expeditionNumber),
    });
    get().saveNow();
    return true;
  },

  buyUpgrade: (id) => {
    const s = get();
    const def = UPGRADES.find((u) => u.id === id);
    if (!def) return false;
    const lvl = s.upgrades[id] ?? 0;
    if (lvl >= def.maxLevel) return false;
    const cost = upgradeCost(def, lvl);
    if (s.resources.chroma < cost) return false;
    set({
      resources: { ...s.resources, chroma: s.resources.chroma - cost },
      upgrades: { ...s.upgrades, [id]: lvl + 1 },
    });
    get().saveNow();
    return true;
  },

  resolveChoice: (optionId) => {
    const s = get();
    if (!s.pendingChoice) return;
    const ev = getEventDef(s.pendingChoice.eventId);
    if (!ev) return;
    const opt = ev.options.find((o) => o.id === optionId);
    if (!opt) return;

    const flags = { ...s.storyFlags };
    let chroma = s.resources.chroma;
    let fragments = s.resources.fragments;
    if (opt.effects?.setFlag) flags[opt.effects.setFlag] = true;
    if (opt.effects?.addFragments) fragments += opt.effects.addFragments;
    if (opt.effects?.addChroma) chroma += opt.effects.addChroma;

    // Recrutement : déverrouille le perso correspondant si recruited flag posé.
    const nextChars = { ...s.characters };
    for (const c of CHARACTERS) {
      if (flags[`${c.id}_recruited`] && nextChars[c.id]) {
        nextChars[c.id] = { ...nextChars[c.id], unlocked: true };
      }
    }

    set({
      pendingChoice: null,
      storyFlags: flags,
      triggeredEvents: [...s.triggeredEvents, ev.id],
      resources: { ...s.resources, chroma, fragments },
      characters: nextChars,
    });
    get().saveNow();
  },

  pickEnding: (endingId) => {
    set({ ended: true, endingId });
    get().saveNow();
  },

  saveNow: () => {
    const s = get();
    if (!s.hydrated) return;
    const data: SaveData = {
      version: SAVE_VERSION,
      startedAt: s.startedAt,
      lastTickAt: s.lastTickAt,
      paintressNumber: s.paintressNumber,
      expeditionsSent: s.expeditionsSent,
      ended: s.ended,
      endingId: s.endingId,
      resources: s.resources,
      characters: s.characters,
      upgrades: s.upgrades,
      activeExpeditions: s.activeExpeditions,
      recentReports: s.recentReports,
      storyFlags: s.storyFlags,
      triggeredEvents: s.triggeredEvents,
      pendingChoice: s.pendingChoice,
    };
    writeSave(data);
  },

  resetGame: () => {
    clearSave();
    const fresh = newSave();
    set({
      hydrated: true,
      startedAt: fresh.startedAt,
      lastTickAt: fresh.lastTickAt,
      paintressNumber: fresh.paintressNumber,
      expeditionsSent: fresh.expeditionsSent,
      ended: false,
      endingId: null,
      resources: fresh.resources,
      characters: fresh.characters,
      upgrades: fresh.upgrades,
      activeExpeditions: [],
      recentReports: [],
      storyFlags: {},
      triggeredEvents: [],
      pendingChoice: { eventId: "intro" },
    });
    get().saveNow();
  },
}));
