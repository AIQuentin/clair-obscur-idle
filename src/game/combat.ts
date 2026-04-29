import type {
  CharacterState,
  ExpeditionOutcome,
  ExpeditionReport,
  Resources,
  ZoneDef,
} from "./types";
import { getCharacterDef } from "./characters";
import { rng } from "@/lib/random";

// Calcul de la puissance brute d'une équipe.
export function partyPower(
  charIds: string[],
  characters: Record<string, CharacterState>,
  teamMultiplier: number,
): number {
  let total = 0;
  for (const id of charIds) {
    const def = getCharacterDef(id);
    const st = characters[id];
    if (!def || !st) continue;
    const lvlBonus = 1 + (st.level - 1) * 0.15;
    const moralFactor = 0.6 + (st.espoir / 100) * 0.4;
    total += def.baseStat * lvlBonus * moralFactor;
  }
  return total * teamMultiplier;
}

// Détermine le résultat global de l'expédition selon power vs difficulty.
export function rollOutcome(
  power: number,
  zone: ZoneDef,
  seed: number,
): ExpeditionOutcome {
  const target = zone.difficulty * 10; // baseline
  const ratio = power / Math.max(target, 1);
  const r = rng(seed);
  if (ratio >= 1.5 && r > 0.05) return "success";
  if (ratio >= 1.0 && r > 0.15) return "success";
  if (ratio >= 0.75) return r > 0.5 ? "success" : "partial";
  if (ratio >= 0.5) return r > 0.5 ? "partial" : "failure";
  return r > 0.85 ? "partial" : r > 0.4 ? "failure" : "catastrophe";
}

// Génère un log de combat sur quelques tours, à afficher animé.
export function buildCombatLog(
  charIds: string[],
  zone: ZoneDef,
  outcome: ExpeditionOutcome,
  seed: number,
): string[] {
  const log: string[] = [];
  const r = rng(seed);
  const names = charIds
    .map((id) => getCharacterDef(id)?.name ?? id)
    .filter(Boolean);
  log.push(`L'expédition entre dans : ${zone.name}.`);
  log.push("Tour 1 — La rencontre.");
  if (names[0]) log.push(`${names[0]} ouvre la voie.`);
  if (names[1]) log.push(`${names[1]} couvre les flancs.`);
  log.push("Tour 2 — Les Nevrons attaquent.");
  if (outcome === "success") {
    log.push("Coups précis. La formation tient.");
    if (names[2]) log.push(`${names[2]} achève le porte-étendard.`);
    log.push("Tour 3 — Replis.");
    log.push("L'expédition récupère son butin et se retire en bon ordre.");
  } else if (outcome === "partial") {
    log.push("Échange long et coûteux.");
    log.push(`${names[0] ?? "L'un d'entre vous"} encaisse un coup sévère.`);
    log.push("Tour 3 — La situation se stabilise.");
    log.push("Vous repartez, mais la fatigue se voit sur les visages.");
  } else if (outcome === "failure") {
    log.push("La formation cède.");
    if (r > 0.5)
      log.push(`${names[0] ?? "Un compagnon"} est touché à la jambe.`);
    log.push("Tour 3 — Retraite désordonnée.");
    log.push("Vous sauvez ce que vous pouvez.");
  } else {
    log.push("Catastrophe.");
    log.push("Les Nevrons ne sont pas seuls. Quelque chose les guide.");
    log.push("Tour 3 — Survivre.");
    log.push("Ceux qui rentrent ne raconteront pas tout.");
  }
  return log;
}

// Distribue les dégâts d'Espoir et détermine les morts éventuelles.
export function rollDamages(
  charIds: string[],
  outcome: ExpeditionOutcome,
  seed: number,
  characters: Record<string, CharacterState>,
): { characterId: string; espoirLost: number; died: boolean }[] {
  const damages: { characterId: string; espoirLost: number; died: boolean }[] =
    [];
  for (let i = 0; i < charIds.length; i++) {
    const id = charIds[i];
    const st = characters[id];
    if (!st) continue;
    let base = 5;
    if (outcome === "partial") base = 12;
    if (outcome === "failure") base = 25;
    if (outcome === "catastrophe") base = 45;
    const r = rng(seed + i * 13);
    const espoirLost = Math.floor(base + r * base);
    let died = false;
    if (outcome === "catastrophe") {
      // Mort possible mais évitable : ne tue qu'un perso au plus, et à faible Espoir.
      if (i === 0 && st.espoir - espoirLost <= 0 && rng(seed + 999) > 0.5) {
        died = true;
      }
    }
    damages.push({ characterId: id, espoirLost, died });
  }
  return damages;
}

// Génère le texte narratif court (résumé du rapport).
export function buildNarrative(
  charIds: string[],
  zone: ZoneDef,
  outcome: ExpeditionOutcome,
): string {
  const names = charIds
    .map((id) => getCharacterDef(id)?.name ?? id)
    .join(", ");
  switch (outcome) {
    case "success":
      return `Retour de ${zone.name}. ${names} rapportent. Tout le monde est rentré.`;
    case "partial":
      return `Retour difficile de ${zone.name}. ${names} sont éprouvés.`;
    case "failure":
      return `${zone.name} fut hostile. ${names} reviennent les mains presque vides.`;
    case "catastrophe":
      return `Quelque chose attendait l'expédition à ${zone.name}. Le rapport est court. Trop court.`;
  }
}

// Tirage des récompenses selon la zone et le résultat.
export function rollRewards(
  zone: ZoneDef,
  outcome: ExpeditionOutcome,
  seed: number,
): Resources {
  const r = rng(seed);
  const r2 = rng(seed + 1);
  const factor =
    outcome === "success"
      ? 1
      : outcome === "partial"
        ? 0.55
        : outcome === "failure"
          ? 0.2
          : 0;
  const chroma = Math.floor(
    (zone.rewards.chromaMin +
      r * (zone.rewards.chromaMax - zone.rewards.chromaMin)) *
      factor,
  );
  const lumina = Math.floor(
    (zone.rewards.luminaMin +
      r2 * (zone.rewards.luminaMax - zone.rewards.luminaMin)) *
      factor,
  );
  const fragmentRoll = rng(seed + 2);
  const fragments =
    outcome !== "catastrophe" && fragmentRoll < zone.rewards.fragmentChance
      ? 1
      : 0;
  return { chroma, lumina, fragments };
}

export function buildReport(args: {
  expeditionNumber: number;
  paintressNumber: number;
  charIds: string[];
  zone: ZoneDef;
  characters: Record<string, CharacterState>;
  teamMultiplier: number;
  seed: number;
}): {
  report: ExpeditionReport;
  damages: { characterId: string; espoirLost: number; died: boolean }[];
} {
  const power = partyPower(args.charIds, args.characters, args.teamMultiplier);
  const outcome = rollOutcome(power, args.zone, args.seed);
  const log = buildCombatLog(args.charIds, args.zone, outcome, args.seed);
  const rewards = rollRewards(args.zone, outcome, args.seed);
  const damages = rollDamages(
    args.charIds,
    outcome,
    args.seed,
    args.characters,
  );
  const narrative = buildNarrative(args.charIds, args.zone, outcome);

  const report: ExpeditionReport = {
    id: `rep_${args.seed}`,
    expeditionNumber: args.expeditionNumber,
    zoneId: args.zone.id,
    zoneName: args.zone.name,
    characterIds: args.charIds,
    outcome,
    rewards,
    combatLog: log,
    narrative,
    damages,
    timestamp: Date.now(),
    paintressNumber: args.paintressNumber,
  };
  return { report, damages };
}
