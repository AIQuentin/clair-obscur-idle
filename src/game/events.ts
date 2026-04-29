import type { NarrativeEventDef } from "./types";
import { FINAL_EXPEDITION } from "./constants";

// Événements narratifs : chaque événement a un trigger qui inspecte l'état
// du jeu et retourne true s'il doit se déclencher. Tous les événements sont
// "oneShot" sauf indication contraire.

export const EVENTS: NarrativeEventDef[] = [
  {
    id: "intro",
    title: "Le Bureau des Expéditions",
    body: `Vous êtes le nouvel archiviste du Bureau. Sur le mur, un grand chiffre noir : 100. La Peintresse l'abaissera bientôt. Quelque part, sur le Continent, il y a peut-être un moyen de l'arrêter.

Gustave dépose un dossier devant vous : « Première expédition. À vous de choisir qui part. »

Maelle est à la fenêtre. Elle ne dit rien.`,
    trigger: (s) => s.expeditionsSent === 0 && !s.triggeredEvents.includes("intro"),
    options: [
      {
        id: "begin",
        label: "Commencer la chronique",
        description: "L'horloge se met en marche.",
        effects: { setFlag: "intro_done" },
      },
    ],
    oneShot: true,
  },
  {
    id: "first_loss",
    title: "Le premier rapport noir",
    body: `Une expédition revient. Pas tous. Le rapport est court. Vous n'avez pas connu celui ou celle qui manque. Cela ne rendra pas la lecture plus facile la prochaine fois.

Maelle vient consulter le registre. Elle ne pose pas de question.`,
    trigger: (s) =>
      s.expeditionsSent >= 3 && !s.triggeredEvents.includes("first_loss"),
    options: [
      {
        id: "note",
        label: "Inscrire un nom dans le registre",
        description: "Un Fragment de Mémoire est consigné.",
        effects: { addFragments: 1, setFlag: "registre_ouvert" },
      },
      {
        id: "skip",
        label: "Refermer sans écrire",
        description: "Le rapport sera oublié comme les autres.",
      },
    ],
    oneShot: true,
  },
  {
    id: "lune_arrives",
    title: "L'érudite arrive",
    body: `Une femme se présente au Bureau, un livre sous le bras. Lune. Elle a lu trop de choses, et veut en lire d'autres, là-bas, sur le Continent.

« Je ne suis pas une combattante. Mais je sais lire ce que vous rapportez. »`,
    trigger: (s) =>
      s.expeditionsSent >= 4 && !s.triggeredEvents.includes("lune_arrives"),
    options: [
      {
        id: "welcome",
        label: "L'accepter dans l'équipe",
        description: "Lune rejoint le Bureau.",
        effects: { setFlag: "lune_recruited" },
      },
    ],
    oneShot: true,
  },
  {
    id: "sciel_arrives",
    title: "Une cartomancienne au Bureau",
    body: `Sciel pose ses cartes sur le bureau. La Tour, l'Ermite, la Mort.

« J'ai déjà tout perdu. Je n'ai plus rien à perdre que des autres. »

Vous devriez vous en souvenir.`,
    trigger: (s) =>
      s.expeditionsSent >= 8 && !s.triggeredEvents.includes("sciel_arrives"),
    options: [
      {
        id: "welcome",
        label: "L'accueillir",
        description: "Sciel rejoint l'expédition.",
        effects: { setFlag: "sciel_recruited" },
      },
    ],
    oneShot: true,
  },
  {
    id: "verso_appears",
    title: "L'étranger sur la jetée",
    body: `Il était sur la jetée à l'aube. Il connaît le nom de Lumière en quatre langues que personne ne parle plus.

« Verso. Vous m'attendiez, je crois. »

Il dit cela comme s'il s'excusait d'être en avance.`,
    trigger: (s) =>
      s.expeditionsSent >= 22 && !s.triggeredEvents.includes("verso_appears"),
    options: [
      {
        id: "trust",
        label: "Lui ouvrir le Bureau",
        description: "Verso rejoint l'expédition.",
        effects: { setFlag: "verso_recruited" },
      },
      {
        id: "wary",
        label: "L'observer d'abord",
        description: "Vous gardez l'œil. Il rejoint quand même — il a sa place.",
        effects: { setFlag: "verso_recruited" },
      },
    ],
    oneShot: true,
  },
  {
    id: "monoco_meeting",
    title: "Le Gestral",
    body: `Au-delà des Berges, l'expédition revient avec un compagnon improbable. Un Gestral, dressé sur ses pattes arrières, courbé en signe de respect.

« Je m'appelle Monoco. Vous combattez la Peintresse. Mon honneur est avec vous. »`,
    trigger: (s) =>
      s.expeditionsSent >= 38 && !s.triggeredEvents.includes("monoco_meeting"),
    options: [
      {
        id: "honor",
        label: "Accepter son serment",
        description: "Monoco rejoint l'expédition.",
        effects: { setFlag: "monoco_recruited", addFragments: 1 },
      },
    ],
    oneShot: true,
  },
  {
    id: "gommage_warn",
    title: "Le Gommage approche",
    body: `Le chiffre baisse. Les rues de Lumière se vident un peu plus à chaque mois. Certaines maisons restent allumées la nuit, vides de leurs habitants.

Maelle vous regarde longuement. « Combien d'entre nous, encore ? »`,
    trigger: (s) =>
      s.paintressNumber <= 60 &&
      s.paintressNumber > 50 &&
      !s.triggeredEvents.includes("gommage_warn"),
    options: [
      {
        id: "promise",
        label: "Lui promettre que vous trouverez un moyen",
        description: "Une promesse pèse plus que vous ne croyez.",
        effects: { setFlag: "promesse_maelle" },
      },
      {
        id: "silent",
        label: "Ne rien dire",
        description: "Le silence est aussi une réponse.",
      },
    ],
    oneShot: true,
  },
  {
    id: "esquie_appears",
    title: "Une amie venue d'ailleurs",
    body: `Au-dessus de la Toile Peinte, quelque chose vole, immense et doux. Elle se pose près du camp.

« Bonjour ! Je m'appelle Esquie. Je peux vous emmener loin. »

Vous comprenez, sans savoir pourquoi, que vous pouvez lui faire confiance.`,
    trigger: (s) =>
      s.expeditionsSent >= 52 && !s.triggeredEvents.includes("esquie_appears"),
    options: [
      {
        id: "embark",
        label: "L'accueillir",
        description: "Esquie rejoint l'expédition. La Toile Peinte s'ouvre.",
        effects: { setFlag: "esquie_recruited", addFragments: 2 },
      },
    ],
    oneShot: true,
  },
  {
    id: "truth_alicia",
    title: "Le vrai nom",
    body: `Verso vous prend à part. Sa voix est basse.

« Maelle. Son vrai nom est Alicia. Elle est ma sœur. Notre mère est la Peintresse. Notre père la cherche, lui aussi. Et il n'est pas notre allié. »

Vous regardez Maelle, dehors, qui rit avec Sciel. Elle ne sait pas encore.`,
    trigger: (s) =>
      s.expeditionsSent >= 60 && !s.triggeredEvents.includes("truth_alicia"),
    options: [
      {
        id: "tell",
        label: "Lui dire",
        description: "La vérité maintenant. Le poids retombera sur vous.",
        effects: { setFlag: "alicia_sait" },
      },
      {
        id: "wait",
        label: "Attendre l'Atelier",
        description: "Elle l'apprendra là-haut, comme nous tous.",
        effects: { setFlag: "alicia_ignore" },
      },
    ],
    oneShot: true,
  },
  {
    id: "final_expedition",
    title: "Expédition 33",
    body: `Le chiffre sur le Monolithe est 33.

Sur le quai, il n'y a plus que vous, Gustave, Maelle, Lune, Sciel, Verso, Monoco et Esquie. Plus une seule expédition n'a fait demi-tour depuis trois mois.

« On y va ensemble, » dit Gustave. Personne ne répond. Tout est dit.

C'est la dernière. À votre choix, ce qu'elle sera.`,
    trigger: (s) =>
      s.expeditionsSent === FINAL_EXPEDITION - 1 &&
      !s.triggeredEvents.includes("final_expedition"),
    options: [
      {
        id: "embark",
        label: "Embarquer pour l'Atelier",
        description: "La 67e expédition se prépare.",
        effects: { setFlag: "final_ready" },
      },
    ],
    oneShot: true,
  },
];

export function findTriggeredEvent(
  state: import("./types").SnapshotForEvents,
): NarrativeEventDef | undefined {
  for (const ev of EVENTS) {
    if (ev.oneShot && state.triggeredEvents.includes(ev.id)) continue;
    if (ev.trigger(state)) return ev;
  }
  return undefined;
}

export function getEventDef(id: string): NarrativeEventDef | undefined {
  return EVENTS.find((e) => e.id === id);
}
