# Lis avec moi

Une application web pour iPad qui aide un enfant de 6 ans à **apprendre à lire** (et à écrire, compter, réfléchir), en passant uniquement par **le son et l'image**.

**[▶ Essayer l'application](https://kidsapp-ebon.vercel.app)** · s'installe sur iPad comme une vraie app, et fonctionne hors-ligne

<p align="center">
  <img src="docs/demo.gif" width="720" alt="Démo sur iPad en mode avion : le jeu Construis, Lumi dit « Bravo ! », passage au niveau 2 et la lettre « l » apparaît">
</p>

<p>
  <img src="docs/carte.png" width="49%" alt="La carte d'aventure : Lumi demande « Où partons-nous ? », les îles Lecture, Logique et Écriture reliées par un chemin">
  <img src="docs/ile.png" width="49%" alt="L'île Lecture : quatre jeux avec leur niveau et leur jauge de progression">
</p>
<p>
  <img src="docs/sons.png" width="49%" alt="Le jeu des sons : Lumi dit « Bravo ! » quand la bonne carte est touchée">
  <img src="docs/construire.png" width="49%" alt="Le jeu Construis : choisir une consonne bleue puis une voyelle rouge">
</p>

---

## Le problème

Mon petit frère a 6 ans et commence à apprendre à lire. Les applications existantes ont souvent un de ces défauts :

- **les consignes sont écrites**… pour un enfant qui ne sait pas encore lire ;
- elles sont pleines de **publicités** ou d'**achats intégrés** ;
- elles **punissent l'erreur** (vies perdues, compteur remis à zéro), ce qui décourage vite.

## La solution

Une app sans aucune consigne écrite. **Tout passe par le son** : l'enfant écoute, puis touche.

Les jeux sont rangés sur des **îles**, reliées sur une carte d'aventure.

| Île | Jeu | Principe |
|---|---|---|
| Lecture | **Les sons** | J'entends « o », je touche la bonne carte. Puis les sons à deux lettres : ou, on, an, oi, in, eu. |
| Lecture | **Les syllabes** | J'entends « mi », je touche « mi ». 9 consonnes, puis les syllabes en é et en ou. |
| Lecture | **Construis** | J'entends « ma », je choisis la consonne **m** puis la voyelle **a** (jusqu'à « t » + « ou »). |
| Lecture | **Les mots** | J'entends « moto », je touche la bonne image (18 mots) ; le mot est écrit dessous, en couleurs. |
| Lecture | **Écris le mot** | J'entends « tomate » et je vois 🍅 : je pose les syllabes dans l'ordre, to + ma + te, parmi des syllabes intruses. |
| Logique | **La suite** | 🍎🍌🍎🍌🍎 ? → je touche l'image qui manque. Les motifs se compliquent (AB → ABC → ABCD…), puis le « ? » peut être au milieu. |
| Écriture | **La dictée** | J'entends « lama » (et je vois 🦙), je l'écris lettre par lettre sur un clavier : des syllabes d'abord, puis des mots de plus en plus longs. |
| Écriture | **Relie les points** | Une lettre en pointillés : je touche les points dans l'ordre, le trait se dessine (le sens du tracé). Plus haut, sans les numéros. |
| Écriture | **Trace au doigt** | Je trace la lettre en glissant le doigt sur une « route » ; il faut passer près de chaque morceau, dans l'ordre. De plus en plus précis avec les niveaux. |
| Écriture | **Majuscules** | Je vois « A », je touche « a » (puis l'inverse), et j'entends le nom de la lettre. Plus haut, des pièges : b / d / p / q. |
| Logique | **L'intrus** | 🐶🐱🐭🚗 : je touche celui qui n'est pas de la même famille, et j'entends son nom (« voiture ! »). Plus haut, l'intrus est proche (une carotte parmi des fruits, un lapin parmi des poissons). |
| Logique | **Mémoire** | Des cartes face cachée : j'en retourne deux, chacune dit son nom ; je retrouve les paires (de 3 à 8 paires). |
| Logique | **Compter** | « Combien de poissons ? » → je touche le bon nombre, jusqu'à **20**, puis parmi d'autres objets à ne pas compter. Toucher un objet le compte à voix haute. |

**Lumi**, une petite étoile, guide l'enfant à voix haute (« Où partons-nous ? », « Choisis un jeu ! »), le félicite (« Bravo ! ») et lui annonce les nouveaux sons.

**Une difficulté qui monte** : à partir du niveau 3, les mauvaises réponses **se ressemblent** (« ma » parmi « mi », « la », « pa » ; « banane » parmi « ananas »), et à partir du niveau 4 il y a **4 cartes** au lieu de 3.

**Une progression sans fin** : 5 bonnes réponses font passer au niveau suivant, qui **ajoute** de nouveaux sons **aux anciens**. L'enfant découvre ainsi du nouveau tout en révisant ce qu'il connaît. Une erreur ne fait rien perdre : on réécoute le son, c'est tout.

**Des autocollants à collectionner** : chaque niveau passé fait gagner un animal, qui apparaît en grand. Dans l'album, l'enfant touche un animal pour entendre son nom, écrit en couleurs dessous : encore un peu de lecture.

---

## Choix de conception

Le vrai utilisateur a 6 ans et ne sait pas lire. Chaque décision part de là.

- **Aucun texte nécessaire.** Les jeux se reconnaissent à leurs exemples (« a i o », « m + a = ma ») plutôt qu'à leur nom. Lumi dit à voix haute ce qui est écrit dans sa bulle (le texte est là pour les adultes).
- **Consonnes en bleu, voyelles en rouge**, partout dans l'app : un repère visuel courant dans l'apprentissage de la lecture.
- **Toucher plutôt que glisser-déposer**, et de gros boutons (60 px minimum) : plus facile pour de petits doigts.
- **L'erreur n'est pas punie** : la carte tremble, le son est redit, et la progression ne recule jamais.
- **On ne montre que ce qui existe** : pas de catégorie « bientôt disponible », qui frustre un enfant.
- **Un univers cohérent** : une carte d'aventure dont les catégories sont des îles, conçue d'abord en maquettes, puis reproduite fidèlement.

## Choix techniques

| Choix | Pourquoi |
|---|---|
| **Toucher d'abord, glisser ensuite** | Pour un enfant de 6 ans, toucher est plus fiable que glisser : presque tous les jeux se jouent au toucher, et l'écriture commence par un clavier (la dictée) et des points à toucher dans l'ordre. Le tracé au doigt vient ensuite, comme une étape plus difficile, avec une détection **tolérante** : lever le doigt ne fait rien perdre, et rien n'est puni. |
| **PWA** plutôt qu'une app native | Pas d'App Store ni de compte développeur : une URL suffit. Installée sur l'écran d'accueil, elle s'ouvre en plein écran et marche **hors-ligne** (le service worker met en cache le code, la police et les 226 sons). |
| **Pas de back-end** | La progression est sauvegardée dans le `localStorage` de l'iPad. Pas de compte, et aucune donnée sur l'enfant ne quitte l'appareil. Les autocollants ne sont même pas sauvegardés : leur nombre se **déduit** des niveaux (un par niveau passé). |
| **Données / logique / affichage séparés** | Le contenu est une simple liste (`data/sons.ts`) : ajouter un son, c'est ajouter une ligne, et les lettres du jeu « Construis » se déduisent toutes seules des données. Les règles (`games/logique.ts`) sont des fonctions pures, faciles à tester. |
| **React Router** | Une URL par écran (`/`, `/lecture`, `/lecture/sons`…) : le bouton retour fonctionne, et on peut recharger la page sur un jeu. |
| **Tests Vitest** | 129 tests sur la logique des jeux, le catalogue, les autocollants, la lecture de la sauvegarde, et la présence de **chaque fichier audio** (un son oublié = un test rouge, pas un bouton muet). Le build Vercel échoue si un test casse. |
| **CSS avec variables** | Les couleurs sont centralisées dans `styles/theme.css`. Chaque île donne sa couleur à toute sa page grâce à des variables CSS héritées : une nouvelle île n'a pas besoin de nouveau CSS. |

**Stack :** React 19 · TypeScript · Vite · React Router · Vitest · Oxlint · vite-plugin-pwa · déploiement continu sur Vercel

---

## Ce que j'ai appris en chemin

Quelques problèmes concrets rencontrés, et comment je les ai résolus :

- **Le son bloqué sur iPad.** Safari interdit de jouer un son tant que l'utilisateur n'a pas touché l'écran. J'utilise un seul lecteur audio pour toute l'app, débloqué au premier toucher. Si un son est refusé (par exemple après un rechargement), il est mis en attente et joué à ce premier toucher, au lieu d'être perdu.
- **Une réponse comptée deux fois.** Dans le jeu « Construis », la vérification se faisait dans un `useEffect`. En y ajoutant la progression, l'effet se serait relancé et aurait compté la même bonne réponse deux fois. Je l'ai déplacée dans le gestionnaire de clic : ce qui arrive à cause d'un clic se traite dans le clic.
- **Une page écrasée dans un carré de 180 px.** J'avais nommé la page Carte `.carte`, une classe qui existait déjà pour les cartes-réponses du jeu. En CSS, une classe s'applique partout : il faut vérifier qu'un nom est libre avant de l'utiliser.
- **Ne jamais faire confiance au stockage.** Ce qui est relu depuis le `localStorage` peut être vide, abîmé ou d'une ancienne version. La lecture est validée (avec un *type guard* TypeScript) et retombe sur le niveau 1 au lieu de planter. Plusieurs tests couvrent ces cas.
- **Ne pas recopier, extraire.** Pour les jeux de l'île Logique, j'aurais pu recopier un jeu existant. J'ai plutôt extrait ce qui était commun : un hook (`usePartie` : étoiles, progression, pauses, autocollant) et un composant cadre (`CadreJeu` : en-tête, Lumi, bouton écouter), qui reçoit le contenu propre à chaque jeu via `children`. Un nouveau jeu ne contient plus que sa question et ses règles.
- **Un même mot pour deux idées.** Le champ « niveau » d'un son voulait dire « voyelle / syllabe / mot ». Quand le niveau de progression est arrivé, je l'ai renommé `type` pour éviter toute confusion.

---

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173 (et l'adresse « Network » pour l'iPad)
npm test         # les tests, en continu
npm run build    # la version de production, dans dist/
```

## Organisation du code

```
src/
├── data/        le contenu : les sons (data/sons.ts) et le catalogue des îles et des jeux
├── games/       les jeux + leurs règles en fonctions pures (logique.ts) et leurs tests
├── pages/       la carte (/) et les îles (/lecture)
├── components/  Lumi, l'en-tête des jeux, la jauge, les icônes SVG…
├── utils/       le son (déblocage iPad) et la sauvegarde de la progression
└── styles/      les couleurs et la police (design tokens)
```

## Et ensuite

- Tester l'app avec mon petit frère, et ajuster ce qui ne marche pas pour lui.
