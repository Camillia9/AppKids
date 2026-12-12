# CLAUDE.md — Lis avec moi

Contexte pour Claude Code. À lire au début de chaque session.

## Le projet

App web (PWA) pour iPad qui aide un enfant de 6 ans (le petit frère de Camillia) à apprendre à lire. Il ne sait pas encore lire : **tout passe par le son et l'image**, jamais par des consignes écrites.

Projet perso de Camillia (sortie du common core de l'École 42), destiné à être présenté en entretien d'alternance. Objectif : un projet **propre, front, pas trop long**, qu'elle comprend et sait expliquer.

## Comment travailler avec Camillia

- **Réponds en français.**
- Elle débute en TypeScript et React (elle a fait du React sans TS sur ft_transcendence). **Explique chaque changement** : quoi, pourquoi, quelle notion. Elle doit pouvoir le raconter en entretien.
- Avance **par petites étapes**, une à la fois. Après chaque étape : lancer `npm test`, vérifier dans `npm run dev`, puis proposer le commit.
- Messages de commit en français.
- Tenir **`GUIDE.md`** à jour (guide du code écrit pour elle) quand un fichier ou une notion importante change.
- Pas de sur-ingénierie : pas de back-end, pas de librairie inutile.

## Stack

- Vite + React + TypeScript (strict, `verbatimModuleSyntax` → `import type` obligatoire pour les types)
- Vitest pour les tests de la logique
- Oxlint
- Déploiement automatique sur Vercel à chaque `git push` sur `main` (repo GitHub `Camillia9/AppKids`)
- Sons générés sur Mac : `say -v Thomas "<texte>" -o /tmp/x.aiff && afconvert -f m4af -d aac /tmp/x.aiff public/sounds/<id>.m4a`
  - Noms de fichiers sans accents. Si la voix prononce mal, lui faire lire un mot qui contient le son (ex. « et » pour « é » ; « où » → ou, « oie » → oi, « hein » → in, « eux » → eu).

## Architecture actuelle

```
src/
├── main.tsx              point d'entrée (+ police Nunito, déblocage audio au 1er toucher)
├── App.tsx               table des routes (React Router, BrowserRouter déclaratif)
├── index.css             styles (utilise les variables de theme.css)
├── styles/theme.css      design tokens : couleurs, rayons, police
├── data/sons.ts          LE CONTENU : sons {id, texte, type, manche, lettres?, emoji?} (type = voyelle/syllabe/mot, ex-« niveau »)
│                         voyelles manches 1-9 (ou on an oi in eu), syllabes 1-12 (m l r p t n s f v, é, ou), mots 1-7
│                         mots : syllabes?: découpage écrit (pom-me), pour « Écris le mot »
├── data/sons.test.ts     chaque son / autocollant / image de L'intrus a son .m4a (via import.meta.glob), ids sans accent, uniques
├── data/autocollants.ts  24 animaux {id, emoji, nom}, dans l'ordre où on les gagne (ajouter À LA FIN)
├── data/familles.ts      familles d'images de L'intrus {id, groupe, images: {emoji, id, nom}[]} (groupe = familles proches) ;
│                         son du nom : nom-<id>.m4a ; imageDe(emoji)
├── data/lettres.ts       tracés de « Relie les points » : {lettre, traits: {points: [x,y][], ferme?}[]} (écart mini 14, testé)
├── data/jeux.ts          LE CATALOGUE : catégories (id, nom, couleur, icône, jeux{id, nom, apercu[], fond}) (+ tests)
├── utils/audio.ts        un seul lecteur Audio partagé, débloqué au 1er toucher (iOS)
├── utils/progression.ts  localStorage « lis-avec-moi:progression » {jeuId: {niveau, bonnes}}, lireSauvegarde (+ tests), useProgression, compterAutocollants(jeuId?, enCours?)
├── components/
│   ├── Lumi.tsx          mascotte : SVG + bulle + bouton écouter ; parle quand `son` change (message/son optionnels → muette)
│   ├── Lettres.tsx       texte lettre par lettre, classes consonne/voyelle (via estVoyelle)
│   ├── EnteteJeu.tsx     en-tête des jeux : retour (..) + Jauge + compteur d'étoiles (key → animation)
│   ├── Jauge.tsx         badge niveau + barre bonnes/5 (prop sombre pour fond nuit) ; aussi sur les cartes de l'île
│   ├── CadreJeu.tsx      écran commun des jeux (EnteteJeu + LumiJeu + bouton écouter [+ consigne image] + NouvelAutocollant), contenu via children
│   ├── LumiJeu.tsx       Lumi des jeux : choisirParole → bravo / nouveau son / autocollant / les deux
│   ├── NouvelAutocollant.tsx  overlay de l'autocollant gagné (pointer-events none, z-index 10 ; .jeu__lumi au-dessus)
│   ├── Icone.tsx         icônes SVG au trait (Record<NomIcone, ReactNode>) : livre, ecouter, retour, etoile
│   └── Ciel.tsx          étoiles décoratives du fond
├── pages/
│   ├── Carte.tsx         /            îles posées en % (emplacements de la maquette) + chemin SVG
│   ├── Album.tsx         /album : 24 cases, gagnés = emoji + nom (touché → animal-<id>.m4a), sinon « ? »
│   └── Ile.tsx           /:categorieId  colline + cartes de jeu (CarteJeu, Tuile) ; Lumi dit lumi-<id>.m4a
└── games/
    ├── logique.ts        fonctions pures : melanger, choisirCible, creerQuestion,
    │                     lettresDisponibles, estBonneSyllabe, estVoyelle, estEmoji,
    │                     Progression, DEBUT, BONNES_PAR_MANCHE, sonsDuNiveau, nouveauxSons,
    │                     ajouterBonneReponse ; creerQuestion(sons, { precedente, parmi, nbChoix, proches }) ;
    │                     ressemblance / lettresCommunes, reglesLecture (proches ≥ niv 3, 4 cartes ≥ niv 4) ;
    │                     reglesEcrire, creerQuestionEcrire, estBonneEcriture (+ ecrire.test.ts) ;
    │                     nombreAutocollants (Σ niveau-1), dernierAutocollant ;
    │                     MOTIFS_PAR_PALIER, reglesSuite, creerSuite, reglesCompter, creerQuestionCompter,
    │                     reglesIntrus, creerQuestionIntrus (+ intrus.test.ts) ; pairesDuNiveau, creerGrille (+ memoire.test.ts) ;
    │                     reglesDictee, creerQuestionDictee, estBonneDictee, reglesRelier, pointsDansLOrdre,
    │                     segmentsTraces (+ ecriture.test.ts) ; ALPHABET, LETTRES_SEMBLABLES, PIEGES,
    │                     reglesMajuscules, creerQuestionMajuscule (+ majuscules.test.ts) ;
    │                     reglesTracer, densifier, avancer, partiesTracees (+ tracer.test.ts)
    ├── logique.test.ts   tests Vitest (+ logiqueIle.test.ts : suite et compter)
    ├── usePartie.ts      hook commun : progression, étoiles, gagne, erreurId, bonneReponse(questionSuivante), mauvaiseReponse, autocollant
    ├── JeuDesSons.tsx    props jeuId + type ; /lecture/sons, /lecture/syllabes, /lecture/mots : j'entends → je touche la bonne carte
    │                     (si le son a un emoji : carte--mot, image au-dessus du mot)
    ├── JeuSyllabes.tsx   prop jeuId ; /lecture/construire : vérification dans le clic (remplir), mécanique propre + CadreJeu
    ├── JeuEcrire.tsx     /lecture/ecrire : j'entends un mot (+ emoji en consigne) → je pose ses syllabes ; cases = numéros de tuiles
    ├── JeuSuite.tsx      /logique/suite : reglesSuite + creerSuite (cases avec null = « ? », au milieu dès le niveau 4)
    ├── JeuDictee.tsx     /ecriture/dictee : reglesDictee (syllabes → mots ≤4, ≤5, tous) ; clavier = lettres uniques + intrus ;
    │                     consigne + mot au 1er mot (state numero), puis le mot seul
    ├── JeuRelier.tsx     /ecriture/relier : SVG (modèle + segmentsTraces) + points = boutons en % ; reglesRelier ;
    │                     sans numéros dès le niveau 4 (1er point clignote, puis seulement après une erreur) ; lettre-<x>.m4a
    ├── JeuMajuscules.tsx /ecriture/majuscules : reglesMajuscules (lettres semblables → alphabet → 2 sens + PIEGES → 4 cartes) ;
    │                     lettres NON colorées (la couleur donnerait la réponse) ; lettre-<x>.m4a pour les 26 lettres
    ├── JeuTracer.tsx     /ecriture/tracer : pointer events + touch-action none ; densifier / avancer / partiesTracees ;
    │                     progression dans un useRef (événements plus rapides que les rendus) ; Morceau = rond si 1 point (i)
    ├── JeuMemoire.tsx    /logique/memoire : pairesDuNiveau (3,4,6,8), creerGrille ; retournees / trouvees ; grille finie = 1 bonne réponse
    │                     chaque carte dit son nom (nom-<id>.m4a de L'intrus), Lumi après DELAI_LUMI
    ├── JeuIntrus.tsx     /logique/intrus : reglesIntrus (3→4 pareils, intrus d'un autre groupe → du même groupe) ;
    │                     bonne réponse → nom de l'intrus, puis Lumi après DELAI_LUMI (usePartie + CadreJeu delaiLumi)
    └── JeuCompter.tsx    /logique/compter : reglesCompter (jusqu'à 20, 1 à 3 sortes mélangées) ; « Combien de X ? » (combien-<id>.m4a)
    │                     + consigne image ; seuls les objets cibles sont comptables (nombre-1..20.m4a)
```

PWA : `vite-plugin-pwa` dans `vite.config.ts` (manifeste standalone, workbox precache js/css/html/svg/png/woff2/m4a, navigateFallback /index.html, autoUpdate). Icônes Lumi dans `public/` (apple-touch-icon 180, pwa-192/512, maskable-512). Police : seulement `@fontsource/nunito/latin-*`. `npm audit` : 4 « moderate » dans workbox-build/glob (build uniquement) — pas de `audit fix --force` (rétrograde le plugin).

`vercel.json` : rewrite de toutes les URL vers `index.html` (sinon 404 en rechargeant `/lecture`).

Couleurs d'île : classe `theme--<couleur>` → variables `--ile` / `--ile-ombre` héritées ; `fond--<couleur>` → fond pâle.

⚠️ Classes CSS globales : vérifier qu'un nom n'existe pas déjà (`.carte` = carte-réponse des jeux, la page s'appelle `.page-carte`).

Principe : **données / logique / affichage** séparés. Le contenu vient des données (ajouter un son = ajouter une ligne ; les lettres du jeu des syllabes sont déduites des données).

## Décisions de conception (à respecter)

- **Direction visuelle « C · Carte d'aventure »** : fond bleu nuit, les catégories sont des îles sur une carte reliées par un chemin en pointillés. Maquettes : https://claude.ai/artifact/2USHkUHBbTXdxwtLuq58w5 (artboards « C · Carte d'aventure » et « C · Île Lecture »).
- **Mascotte : Lumi**, une petite étoile jaune (#FFD166) avec un visage. Elle « parle » via une bulle avec un bouton 🔊.
- Police **Nunito** (700/800/900) installée via `@fontsource/nunito` (fonctionne hors-ligne).
- Couleurs : voir `styles/theme.css`. Îles : Lecture = sable, Écriture = ciel, Logique = herbe, Dessin = rose.
- **Consonnes en bleu, voyelles en rouge** partout.
- Icônes en SVG inline (pas d'emoji dans l'interface finale). Exception validée : les **images des mots** sont des emoji (c'est du contenu, pas de l'interface).
- **Consignes qui ne changent pas** (La suite, L'intrus) : dites une seule fois en arrivant dans le jeu, pas à chaque question (lassant), ni après une erreur ; le bouton 🔊 les répète. Une consigne qui porte une info (« Combien de poissons ? ») est redite à chaque question.
- Toucher plutôt que glisser-déposer (enfant de 6 ans). **Seule exception, choisie par Camillia** : le jeu « Trace au doigt » (le tracé est le geste de l'écriture), avec une détection tolérante (lever le doigt ne fait rien perdre, rien n'est puni).
- Gros boutons (≥ 60 px), pas de survol, zoom et sélection désactivés.
- **Difficulté** : Camillia a trouvé les premiers jeux trop simples pour son frère (6 ans). Monter vite : Compter va jusqu'à 20 avec des objets intrus, La suite jusqu'à ABCD avec « ? » au milieu ; Lecture : beaucoup plus de contenu, réponses « proches » dès le niveau 3, 4 cartes dès le niveau 4.
- **Progression sans fin** (pas de « 3/3 étoiles = fini ») : sur chaque jeu, un badge de niveau (1, 2, 3… sans plafond) + une jauge vers la prochaine nouveauté.
- **Manches** : 5 bonnes réponses **dans la manche** (une erreur ne remet PAS le compteur à zéro) → niveau suivant, de nouveaux sons/lettres s'ajoutent **aux anciens** (révision naturelle).
- Ne pas montrer de catégories vides (« bientôt disponible ») : mieux vaut 2 catégories remplies.

## Feuille de route

1. ✅ (à vérifier) **Thème** : police Nunito + variables CSS dans `styles/theme.css`, `index.css` réécrit avec `var(--…)`.
2. ✅ **Navigation avec React Router** : Carte (`/`) → Île (`/lecture`) → Jeu (`/lecture/sons`, `/lecture/syllabes`, `/lecture/construire`). Un catalogue `data/jeux.ts` (catégories : id, nom, couleur, icône, liste de jeux). Garder le déblocage audio au premier toucher.
3. ✅ **Page Carte** puis **page Île Lecture**, fidèles aux maquettes. Composant `Lumi` réutilisable (SVG + bulle + bouton écouter).
4. ✅ **Restyler les jeux existants** dans l'ambiance (en-tête avec retour + compteur d'étoiles, cartes crème, Lumi qui félicite).
5. ✅ **Manches** (au passage de niveau : Lumi annonce, la question suivante porte sur le nouveau son, pause plus longue) : champ `manche` sur chaque son dans `data/sons.ts`, logique dans `logique.ts` (+ tests), sauvegarde de la progression dans `localStorage`, affichage badge + jauge.
6. ✅ PWA (testée sur iPad, OK). ✅ README recruteurs (captures dans `docs/`, générées avec Chrome headless + progression simulée) ; démo `docs/demo.gif` (convertie avec un script Swift AVFoundation + ImageIO : brew ne peut pas installer ffmpeg sur ce Mac, CLT trop anciens). Puis tests avec le petit frère.
7. ✅ Jeu des mots (`/lecture/mots`, emoji + mot coloré ; mots en manches : lama/moto/rat, lit/riz, ami). Île : tous les jeux sur une ligne en paysage, 2×2 en portrait.
8. ✅ Autocollants : un animal par passage de niveau (déduit des niveaux, pas sauvegardé), affiché en grand + Lumi ; album /album (bouton sur la carte). PAUSE_NIVEAU 3,2 s.
9. ✅ Île Logique (herbe, icône formes) : La suite + Compter. Les îles reçoivent leur Lumi via lumi-<id>.m4a.
10. ✅ Écris le mot (5ᵉ jeu Lecture). Île : 5 jeux sur une ligne en paysage, 3 colonnes en portrait.
11. ✅ L'intrus (3ᵉ jeu Logique).
12. ✅ Jeu de mémoire (4ᵉ jeu Logique).
13. ✅ Île Écriture (ciel, icône crayon) : La dictée + Relie les points. Écrire sans glisser (clavier, points à toucher).
14. ✅ Majuscules (3ᵉ jeu Écriture).
15. ✅ Trace au doigt (4ᵉ jeu Écriture). Vérifié avec un vrai glissé (Chrome piloté par le protocole DevTools, script hors projet).
16. Idées : retours du petit frère.
