# Lumière Éternelle — un idle game *Clair Obscur : Expédition 33*

Un jeu incrémental jouable dans le navigateur. Le joueur dirige le **Bureau des Expéditions** de Lumière. Le compteur de la Peintresse démarre à **100** et chaque expédition envoyée le fait baisser. La **67ᵉ expédition** s'appelle l'**Expédition 33** — c'est la fin du jeu, avec un choix final.

> Fan project — sans affiliation avec Sandfall Interactive.

---

## ✨ Fonctionnalités

- 🎨 Génération passive de Chroma (ressource principale) — fonctionne onglet fermé
- 🗺️ 6 zones du Continent à explorer progressivement
- 👥 7 compagnons canoniques : Gustave, Maelle, Lune, Sciel, Verso, Monoco, Esquie — **tous présents pour l'Expédition 33**
- 🌳 **Arbre généalogique** des Dessendre + alliés
- ⚔️ Résolution d'expéditions avec **log de combat animé**
- 📜 Événements narratifs scénarisés et choix qui modifient l'histoire
- 💀 Mort de personnages **possible mais évitable** (Fragments de Mémoire)
- 💾 Sauvegarde locale (`localStorage`) avec crédit hors-ligne
- 🎬 **3 fins** au choix lors de l'Expédition 33

---

## 🚀 Prise en main locale

Pré-requis : **Node.js ≥ 18**.

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Build de production :

```bash
npm run build
npm start
```

---

## 🗂️ Structure du projet

```
src/
├── app/                  # Pages Next.js (App Router)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/           # UI React
│   ├── Header.tsx
│   ├── TabNav.tsx
│   ├── BureauPanel.tsx
│   ├── ExpeditionPanel.tsx
│   ├── CharacterRoster.tsx
│   ├── FamilyTree.tsx
│   ├── NarrativeFeed.tsx
│   ├── CombatLog.tsx
│   ├── ChoiceModal.tsx
│   ├── EndingScreen.tsx
│   └── GameTick.tsx
├── game/                 # Logique pure
│   ├── types.ts
│   ├── constants.ts
│   ├── characters.ts     # données canoniques des persos
│   ├── zones.ts          # zones du Continent
│   ├── upgrades.ts       # améliorations du Bureau
│   ├── events.ts         # événements narratifs
│   ├── family.ts         # arbre généalogique
│   ├── combat.ts         # résolution des expéditions
│   ├── store.ts          # state Zustand + actions
│   └── save.ts           # localStorage I/O
└── lib/
    ├── format.ts
    └── random.ts
```

---

## 🎮 Boucle de jeu

1. Vous générez du **Chroma** passivement.
2. Vous lancez une **expédition** : choix d'une zone + 1 à 4 compagnons.
3. Le timer s'écoule (même onglet fermé).
4. Au retour : log de combat, rapport narratif, récompenses, dégâts d'Espoir.
5. Le compteur de la Peintresse baisse de 1.
6. À la 67ᵉ expédition (compteur = 33) : **choix final**.

---

## 📦 Stack technique

- **Next.js 14** (App Router)
- **TypeScript** strict
- **Tailwind CSS** (palette Belle Époque sombre)
- **Zustand** (state management)
- Aucune base de données : tout en `localStorage`

---

## ☁️ Déploiement sur Vercel

### 1. Créer un repo GitHub

```bash
git init
git add .
git commit -m "Initial commit — Lumière Éternelle"
git branch -M main
# Crée le repo sur github.com puis :
git remote add origin https://github.com/<ton-user>/clair-obscur-idle.git
git push -u origin main
```

### 2. Connecter à Vercel

1. Va sur [vercel.com/new](https://vercel.com/new)
2. **Import Git Repository** → sélectionne le repo
3. Vercel détecte Next.js automatiquement
4. Clique sur **Deploy**

L'URL publique est disponible en moins de 2 minutes (`mon-projet.vercel.app`).

À chaque `git push` sur `main`, Vercel redéploie automatiquement.

---

## 🎨 Adapter / étendre le jeu

| Tu veux… | Édite ce fichier |
|---|---|
| Ajouter un personnage | `src/game/characters.ts` + `src/game/family.ts` |
| Ajouter une zone | `src/game/zones.ts` |
| Ajouter un événement narratif | `src/game/events.ts` |
| Ajouter un upgrade du Bureau | `src/game/upgrades.ts` |
| Modifier les courbes (coûts, durées) | `src/game/constants.ts` + `upgrades.ts` |
| Changer la palette / typo | `tailwind.config.ts` + `globals.css` |
| Modifier la fin | `src/components/EndingScreen.tsx` |

---

## 🧪 Tester rapidement

Pour tester sans attendre la progression naturelle, tu peux booster ta sauvegarde manuellement :

1. Ouvre la console du navigateur
2. Tape :
   ```js
   const s = JSON.parse(localStorage.getItem("clair-obscur-idle:save:v1"));
   s.resources.chroma = 999999;
   s.expeditionsSent = 65; // proche de la fin
   s.paintressNumber = 35;
   localStorage.setItem("clair-obscur-idle:save:v1", JSON.stringify(s));
   location.reload();
   ```

---

## 📜 Licence

Code : MIT.
Univers, personnages et thèmes : © Sandfall Interactive — utilisé ici à titre de fan project non-commercial.
