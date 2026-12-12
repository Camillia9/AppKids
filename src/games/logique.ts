import type { Son } from '../data/sons'
import type { Famille } from '../data/familles'
import type { LettreATracer, Point, Trait } from '../data/lettres'

export interface Question {
  cible: Son
  choix: Son[]
}

export function melanger<T>(tableau: T[]): T[] {
  const copie = [...tableau]
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copie[i], copie[j]] = [copie[j], copie[i]]
  }
  return copie
}

export function choisirCible(sons: Son[], precedente?: Son): Son {
  const candidats = sons.filter((s) => s.id !== precedente?.id)
  return candidats[Math.floor(Math.random() * candidats.length)]
}

// Combien deux sons se ressemblent : le nombre de lettres en commun.
// « ma » et « mi » → 1 (le m) ; « banane » et « ananas » → 2 (a, n) ; « ma » et « ro » → 0.
export function ressemblance(a: Son, b: Son): number {
  return lettresCommunes(a.texte, b.texte)
}

// Le nombre de lettres différentes que deux textes ont en commun : « banane » / « ananas » → 2
export function lettresCommunes(a: string, b: string): number {
  const lettresDeB = new Set(b)
  return new Set([...a].filter((l) => lettresDeB.has(l))).size
}

export interface OptionsQuestion {
  precedente?: Son  // la cible d'avant (pour ne pas la reposer)
  parmi?: Son[]     // où choisir la bonne réponse (ex. les nouveaux sons, pour les faire découvrir)
  nbChoix?: number  // combien de cartes (3 par défaut)
  proches?: boolean // mauvaises réponses qui RESSEMBLENT à la bonne (plus difficile)
}

// sons : toutes les cartes possibles à ce niveau.
export function creerQuestion(sons: Son[], options: OptionsQuestion = {}): Question {
  const { precedente, parmi = sons, nbChoix = 3, proches = false } = options
  const cible = choisirCible(parmi, precedente)
  const autres = melanger(sons.filter((s) => s.id !== cible.id))
  // Les plus ressemblants d'abord (le tri garde l'ordre au hasard entre ceux qui se ressemblent autant)
  if (proches) autres.sort((a, b) => ressemblance(b, cible) - ressemblance(a, cible))
  return { cible, choix: melanger([cible, ...autres.slice(0, nbChoix - 1)]) }
}

// La difficulté des jeux « j'entends → je touche » de l'île Lecture
export function reglesLecture(niveau: number): { nbChoix: number; proches: boolean } {
  return {
    nbChoix: niveau >= 4 ? 4 : 3, // 4 cartes à partir du niveau 4
    proches: niveau >= 3,         // mauvaises réponses qui se ressemblent à partir du niveau 3
  }
}

// --- Jeu des syllabes ---

export function lettresDisponibles(syllabes: Son[]) {
  const consonnes = new Set<string>()
  const voyelles = new Set<string>()
  for (const s of syllabes) {
    if (s.lettres) {
      consonnes.add(s.lettres[0])
      voyelles.add(s.lettres[1])
    }
  }
  return { consonnes: [...consonnes], voyelles: [...voyelles] }
}

export function estBonneSyllabe(cible: Son, consonne: string, voyelle: string): boolean {
  return cible.lettres?.[0] === consonne && cible.lettres?.[1] === voyelle
}
// Pour colorier les lettres : voyelles en rouge, consonnes en bleu.
export function estVoyelle(lettre: string): boolean {
  return 'aeiouyéèêàâîôû'.includes(lettre.toLowerCase())
}

// Un emoji (ex. '🦙') ? \p{Extended_Pictographic} = « tout caractère qui est un pictogramme ».
export function estEmoji(texte: string): boolean {
  return /\p{Extended_Pictographic}/u.test(texte)
}

// --- Manches et progression ---

export const BONNES_PAR_MANCHE = 5

// Où en est l'enfant dans un jeu
export interface Progression {
  niveau: number // 1, 2, 3… sans plafond
  bonnes: number // bonnes réponses dans la manche en cours (0 à 4)
}

export const DEBUT: Progression = { niveau: 1, bonnes: 0 }

// Les sons qu'on peut poser à ce niveau : ceux des manches déjà atteintes.
// Les anciens restent → révision naturelle.
export function sonsDuNiveau(sons: Son[], niveau: number): Son[] {
  return sons.filter((s) => s.manche <= niveau)
}

// Les sons qui arrivent pile à ce niveau (vide s'il n'y a plus de nouveautés).
export function nouveauxSons(sons: Son[], niveau: number): Son[] {
  return sons.filter((s) => s.manche === niveau)
}

// Une bonne réponse de plus. À la 5e, niveau suivant et compteur remis à 0.
// (Une erreur ne change rien : il n'y a pas de fonction pour ça, exprès.)
export function ajouterBonneReponse(p: Progression): Progression {
  const bonnes = p.bonnes + 1
  if (bonnes >= BONNES_PAR_MANCHE) return { niveau: p.niveau + 1, bonnes: 0 }
  return { niveau: p.niveau, bonnes }
}

// --- Autocollants ---
// On ne les sauvegarde pas : on les DÉDUIT des niveaux.
// Chaque passage de niveau en donne un → total = somme des (niveau - 1) de tous les jeux.

export function nombreAutocollants(progressions: Progression[]): number {
  return progressions.reduce((total, p) => total + (p.niveau - 1), 0)
}

// L'autocollant qu'on vient de gagner, sachant qu'on en a maintenant `nombre`.
// null s'il n'y en a pas (nombre = 0) ou si la collection est déjà complète.
export function dernierAutocollant<T>(collection: T[], nombre: number): T | null {
  if (nombre < 1 || nombre > collection.length) return null
  return collection[nombre - 1]
}

// --- Écris le mot ---

export interface ReglesEcrire {
  maxSyllabes: number // mots de 2 syllabes, puis jusqu'à 3
  nbIntrus: number    // combien de tuiles en trop (qui ne sont pas dans le mot)
  proches: boolean    // des tuiles en trop qui ressemblent au mot
}

export function reglesEcrire(niveau: number): ReglesEcrire {
  if (niveau === 1) return { maxSyllabes: 2, nbIntrus: 2, proches: false }
  if (niveau === 2) return { maxSyllabes: 2, nbIntrus: 3, proches: true }
  if (niveau === 3) return { maxSyllabes: 3, nbIntrus: 3, proches: true }
  return { maxSyllabes: 3, nbIntrus: 4, proches: true }
}

export interface QuestionEcrire {
  mot: Son           // le mot à écrire (on l'entend, on voit son image)
  syllabes: string[] // la bonne réponse, dans l'ordre : ['to', 'ma', 'te']
  tuiles: string[]   // les tuiles proposées, mélangées : les syllabes du mot + les intrus
}

// mots : tous les mots (seuls ceux de 2 syllabes ou plus servent dans ce jeu)
export function creerQuestionEcrire(mots: Son[], niveau: number, precedent?: Son): QuestionEcrire {
  const { maxSyllabes, nbIntrus, proches } = reglesEcrire(niveau)
  const nbSyllabes = (m: Son) => m.syllabes?.length ?? 0
  const possibles = mots.filter((m) => nbSyllabes(m) >= 2 && nbSyllabes(m) <= maxSyllabes)
  const mot = choisirCible(possibles, precedent)
  const syllabes = mot.syllabes ?? []

  // Les intrus : des syllabes des AUTRES mots (chacune une seule fois), pas celles du mot
  const autres = melanger([...new Set(mots.flatMap((m) => m.syllabes ?? []))].filter((s) => !syllabes.includes(s)))
  if (proches) autres.sort((a, b) => lettresCommunes(b, mot.texte) - lettresCommunes(a, mot.texte))
  return { mot, syllabes, tuiles: melanger([...syllabes, ...autres.slice(0, nbIntrus)]) }
}

// Les syllabes posées dans les cases forment-elles le mot ?
export function estBonneEcriture(syllabes: string[], ecrit: string[]): boolean {
  return ecrit.join('') === syllabes.join('')
}

// --- Île Logique : l'intrus ---

export interface ReglesIntrus {
  nbPareils: number // combien d'images de la même famille (+ 1 intrus)
  proche: boolean   // l'intrus vient-il d'une famille du MÊME groupe (plus difficile) ?
}

export function reglesIntrus(niveau: number): ReglesIntrus {
  if (niveau === 1) return { nbPareils: 3, proche: false }
  if (niveau === 2) return { nbPareils: 4, proche: false }
  if (niveau === 3) return { nbPareils: 3, proche: true }
  return { nbPareils: 4, proche: true }
}

export interface QuestionIntrus {
  famille: string  // l'id de la famille des images « pareilles »
  intrus: string   // l'emoji à trouver
  images: string[] // tous les emoji, mélangés
}

export function creerQuestionIntrus(familles: Famille[], niveau: number, precedente?: string): QuestionIntrus {
  const { nbPareils, proche } = reglesIntrus(niveau)
  const memeGroupe = (a: Famille, b: Famille) => a.groupe === b.groupe && a.id !== b.id

  // Si l'intrus doit être proche, la famille doit avoir au moins une « voisine » dans son groupe
  let possibles = familles.filter((f) => f.id !== precedente)
  if (proche) possibles = possibles.filter((f) => familles.some((g) => memeGroupe(f, g)))
  const famille = possibles[Math.floor(Math.random() * possibles.length)]

  // D'où vient l'intrus : du même groupe (proche) ou d'un autre groupe (facile à repérer)
  const sources = familles.filter((g) => (proche ? memeGroupe(famille, g) : g.groupe !== famille.groupe))
  const source = sources[Math.floor(Math.random() * sources.length)]
  const intrus = source.images[Math.floor(Math.random() * source.images.length)].emoji

  const pareilles = melanger(famille.images).slice(0, nbPareils).map((image) => image.emoji)
  return { famille: famille.id, intrus, images: melanger([...pareilles, intrus]) }
}

// --- Île Logique : le jeu de mémoire ---

// Combien de paires à retrouver : 3, puis 4, 6, et 8 au maximum (16 cartes).
export function pairesDuNiveau(niveau: number): number {
  return [3, 4, 6][niveau - 1] ?? 8
}

// Une grille : chaque image deux fois, le tout mélangé. images = toutes les images possibles.
export function creerGrille(images: string[], paires: number): string[] {
  const choisies = melanger(images).slice(0, paires)
  return melanger([...choisies, ...choisies])
}

// --- Île Écriture : la dictée ---

export interface ReglesDictee {
  type: 'syllabe' | 'mot' // des syllabes au début, puis des mots
  maxLettres: number      // la longueur maximale de ce qu'on écrit
  nbIntrus: number        // touches en trop sur le clavier
}

export function reglesDictee(niveau: number): ReglesDictee {
  if (niveau === 1) return { type: 'syllabe', maxLettres: 2, nbIntrus: 2 }
  if (niveau === 2) return { type: 'mot', maxLettres: 4, nbIntrus: 3 }
  if (niveau === 3) return { type: 'mot', maxLettres: 5, nbIntrus: 4 }
  return { type: 'mot', maxLettres: 99, nbIntrus: 5 }
}

export interface QuestionDictee {
  son: Son          // ce qu'on entend et qu'on doit écrire
  touches: string[] // le clavier : les lettres du mot (une fois chacune) + des intrus, mélangées
}

const LETTRES_INTRUSES = [...'aeioulmnprstvbdfé']

export function creerQuestionDictee(sons: Son[], niveau: number, precedent?: Son): QuestionDictee {
  const { type, maxLettres, nbIntrus } = reglesDictee(niveau)
  const possibles = sons.filter(
    (s) =>
      s.type === type &&
      [...s.texte].length <= maxLettres &&
      (type === 'mot' || s.manche <= 4), // syllabes : les plus simples (m, l, r)
  )
  const son = choisirCible(possibles, precedent)
  const lettresDuMot = [...new Set(son.texte)] // « pomme » → p, o, m, e (une touche sert plusieurs fois)
  const intrus = melanger(LETTRES_INTRUSES.filter((l) => !lettresDuMot.includes(l))).slice(0, nbIntrus)
  return { son, touches: melanger([...lettresDuMot, ...intrus]) }
}

export function estBonneDictee(texte: string, tape: string[]): boolean {
  return tape.join('') === texte
}

// --- Île Écriture : relie les points ---

export function reglesRelier(niveau: number): { lettres: string[]; numeros: boolean } {
  const palier1 = ['l', 'i', 'o', 'c']
  const palier2 = [...palier1, 'u', 'v', 'n', 'r']
  const palier3 = [...palier2, 'a', 'e', 'd', 'b']
  if (niveau === 1) return { lettres: palier1, numeros: true }
  if (niveau === 2) return { lettres: palier2, numeros: true }
  if (niveau === 3) return { lettres: palier3, numeros: true }
  return { lettres: palier3, numeros: false } // sans numéros : il faut connaître le sens du tracé
}

// Tous les points d'une lettre, dans l'ordre où on les touche (trait après trait)
export function pointsDansLOrdre(lettre: LettreATracer): Point[] {
  return lettre.traits.flatMap((t) => t.points)
}

// Les traits déjà dessinés après `nbTouches` points touchés.
// On relie les points d'un même trait (pas le dernier d'un trait au premier du suivant : on lève le crayon).
export function segmentsTraces(lettre: LettreATracer, nbTouches: number): [Point, Point][] {
  const segments: [Point, Point][] = []
  let reste = nbTouches
  for (const trait of lettre.traits) {
    const faits = Math.max(0, Math.min(reste, trait.points.length))
    reste -= faits
    for (let i = 1; i < faits; i++) segments.push([trait.points[i - 1], trait.points[i]])
    // Un trait fermé (le o) : quand il est fini, on revient au point de départ
    if (trait.ferme && faits === trait.points.length) segments.push([trait.points[faits - 1], trait.points[0]])
  }
  return segments
}

// --- Île Écriture : majuscule / minuscule ---

export const ALPHABET = [...'abcdefghijklmnopqrstuvwxyz']
// Les lettres qui ont la même forme en majuscule et en minuscule (C/c, O/o…) : pour commencer
export const LETTRES_SEMBLABLES = [...'cosvxzuwpk']
// Des lettres faciles à confondre : aux niveaux difficiles, les mauvaises réponses viennent d'ici
export const PIEGES = [['b', 'd', 'p', 'q'], ['n', 'm', 'u', 'h'], ['i', 'l', 'j', 't'], ['a', 'o', 'e', 'c'], ['v', 'w', 'y'], ['f', 't', 'r'], ['g', 'q', 'y']]

export interface ReglesMajuscules {
  lettres: string[]     // les lettres possibles
  sensAuHasard: boolean // false : on voit la majuscule, on cherche la minuscule ; true : l'un ou l'autre
  nbChoix: number
  pieges: boolean       // mauvaises réponses faciles à confondre (b / d / p / q)
}

export function reglesMajuscules(niveau: number): ReglesMajuscules {
  if (niveau === 1) return { lettres: LETTRES_SEMBLABLES, sensAuHasard: false, nbChoix: 3, pieges: false }
  if (niveau === 2) return { lettres: ALPHABET, sensAuHasard: false, nbChoix: 3, pieges: false }
  if (niveau === 3) return { lettres: ALPHABET, sensAuHasard: true, nbChoix: 3, pieges: true }
  return { lettres: ALPHABET, sensAuHasard: true, nbChoix: 4, pieges: true }
}

export interface QuestionMajuscule {
  lettre: string   // la lettre, en minuscule (pour son nom : lettre-<x>.m4a)
  modele: string   // ce qu'on voit : « A »
  reponse: string  // ce qu'on cherche : « a »
  choix: string[]  // les cartes, toutes dans la même écriture que la réponse
}

export function creerQuestionMajuscule(niveau: number, precedente?: string): QuestionMajuscule {
  const { lettres, sensAuHasard, nbChoix, pieges } = reglesMajuscules(niveau)
  const possibles = lettres.filter((l) => l !== precedente)
  const lettre = possibles[Math.floor(Math.random() * possibles.length)]

  // On cherche la minuscule (A → a), ou, si le sens est au hasard, parfois la majuscule (a → A)
  const versMinuscule = !sensAuHasard || Math.random() < 0.5
  const ecrire = (l: string) => (versMinuscule ? l : l.toUpperCase())

  // Mauvaises réponses : n'importe quelles autres lettres, ou d'abord celles qu'on confond (pièges)
  const autres = melanger(ALPHABET.filter((l) => l !== lettre))
  if (pieges) {
    const voisines = new Set(PIEGES.filter((groupe) => groupe.includes(lettre)).flat())
    autres.sort((a, b) => Number(voisines.has(b)) - Number(voisines.has(a)))
  }

  return {
    lettre,
    modele: versMinuscule ? lettre.toUpperCase() : lettre,
    reponse: ecrire(lettre),
    choix: melanger([lettre, ...autres.slice(0, nbChoix - 1)]).map(ecrire),
  }
}

// --- Île Écriture : trace au doigt ---

export function reglesTracer(niveau: number): { lettres: string[]; tolerance: number } {
  return {
    lettres: reglesRelier(niveau).lettres,       // les mêmes lettres, par paliers
    tolerance: [16, 14, 12][niveau - 1] ?? 10,   // à quelle distance de la lettre le doigt peut passer
  }
}

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])

// Ajoute des points le long d'un trait, tous les `pas` environ : le doigt devra passer près de
// CHACUN, dans l'ordre. Avec seulement les points d'origine (parfois 33 d'écart), on pourrait couper.
export function densifier(trait: Trait, pas = 8): Point[] {
  const points = trait.ferme ? [...trait.points, trait.points[0]] : trait.points // le o revient au départ
  const resultat: Point[] = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    const morceaux = Math.max(1, Math.ceil(distance(points[i - 1], points[i]) / pas))
    for (let k = 1; k <= morceaux; k++) {
      resultat.push([x0 + ((x1 - x0) * k) / morceaux, y0 + ((y1 - y0) * k) / morceaux])
    }
  }
  return resultat
}

// Le doigt est en `doigt`. Tant qu'il est assez près de la prochaine étape, on avance.
// On ne regarde QUE la prochaine étape : impossible de sauter un morceau de la lettre.
export function avancer(etapes: Point[], suivante: number, doigt: Point, tolerance: number): number {
  let i = suivante
  while (i < etapes.length && distance(doigt, etapes[i]) <= tolerance) i++
  return i
}

// Ce qui est déjà tracé : pour chaque trait, ses étapes atteintes (le début du trait).
export function partiesTracees(traits: Point[][], progres: number): Point[][] {
  const parties: Point[][] = []
  let reste = progres
  for (const trait of traits) {
    const atteintes = Math.max(0, Math.min(reste, trait.length))
    reste -= atteintes
    if (atteintes > 0) parties.push(trait.slice(0, atteintes))
  }
  return parties
}

// --- Île Logique : la suite ---

// Les motifs, par palier de difficulté. 'AAB' = 2 fois la même image, puis une autre.
export const MOTIFS_PAR_PALIER = [
  ['AB', 'AAB', 'ABB'],
  ['ABC', 'AABB', 'ABBC'],
  ['ABCD', 'AABBC', 'ABAC', 'ABCB'],
]

export interface ReglesSuite {
  motifs: string[]      // les motifs possibles à ce niveau
  trouAuMilieu: boolean // le « ? » peut-il être ailleurs qu'à la fin ?
}

// Niveaux 1 à 3 : un palier chacun. Ensuite (sans fin) : les motifs difficiles,
// et le « ? » peut être au milieu de la suite.
export function reglesSuite(niveau: number): ReglesSuite {
  if (niveau <= MOTIFS_PAR_PALIER.length) return { motifs: MOTIFS_PAR_PALIER[niveau - 1], trouAuMilieu: false }
  return { motifs: [...MOTIFS_PAR_PALIER[1], ...MOTIFS_PAR_PALIER[2]], trouAuMilieu: true }
}

export interface QuestionSuite {
  cases: (string | null)[] // les images affichées ; null = la case « ? »
  reponse: string          // l'image qui va dans la case « ? »
  choix: string[]          // 3 images à toucher, dont la réponse
}

export function creerSuite(motif: string, images: string[], trouAuMilieu = false): QuestionSuite {
  const lettres = [...new Set(motif)]                         // 'AAB' → ['A', 'B']
  const tirees = melanger(images).slice(0, lettres.length + 2) // une image par lettre + 2 en trop
  const imageDe = (lettre: string) => tirees[lettres.indexOf(lettre)]

  // 2 tours de motif minimum (+ un bout au hasard), 11 cases au maximum pour tenir à l'écran
  const longueur = Math.min(11, motif.length * 2 + 1 + Math.floor(Math.random() * motif.length))
  const complete = Array.from({ length: longueur }, (_, i) => imageDe(motif[i % motif.length]))

  // Où est le « ? » : à la fin, ou n'importe où après le 1er tour de motif (on a vu le motif en entier)
  const trou = trouAuMilieu
    ? motif.length + Math.floor(Math.random() * (longueur - motif.length))
    : longueur - 1
  const reponse = complete[trou]
  const cases = complete.map((image, i) => (i === trou ? null : image))

  // Mauvaises réponses : d'abord les autres images du motif (plus difficile), puis les images en trop
  // (tirees commence justement par les images du motif)
  const autres = tirees.filter((t) => t !== reponse).slice(0, 2)
  return { cases, reponse, choix: melanger([reponse, ...autres]) }
}

// --- Île Logique : compter ---

export interface ReglesCompter {
  min: number    // le plus petit nombre à compter
  max: number    // le plus grand
  sortes: number // combien de sortes d'objets mélangées (1 = que des 🐟 ; 2 = 🐟 et 🍎…)
}

// La difficulté monte vite : jusqu'à 20 objets, mélangés avec d'autres à ne pas compter.
export function reglesCompter(niveau: number): ReglesCompter {
  if (niveau === 1) return { min: 1, max: 5, sortes: 1 }
  if (niveau === 2) return { min: 4, max: 10, sortes: 1 }
  if (niveau === 3) return { min: 3, max: 10, sortes: 2 }
  if (niveau === 4) return { min: 6, max: 15, sortes: 2 }
  return { min: 8, max: 20, sortes: 3 }
}

export interface QuestionCompter {
  nombre: number   // combien d'objets à compter
  cible: string    // lesquels (ex. '🐟')
  objets: string[] // tout ce qui est affiché, mélangé : les cibles + les autres sortes
  choix: number[]  // 3 nombres à toucher, dont la réponse
}

const auHasard = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1))

export function creerQuestionCompter(niveau: number, images: string[], precedent?: number): QuestionCompter {
  const { min, max, sortes } = reglesCompter(niveau)

  let nombre = auHasard(min, max)
  while (nombre === precedent) nombre = auHasard(min, max) // jamais deux fois le même de suite

  // La sorte à compter, et les autres sortes (2 à 5 objets de chaque) pour brouiller
  const [cible, ...autresSortes] = melanger(images).slice(0, sortes)
  const intrus = autresSortes.flatMap((image) => Array<string>(auHasard(2, 5)).fill(image))
  const objets = melanger([...Array<string>(nombre).fill(cible), ...intrus])

  // Mauvaises réponses : des nombres proches (sinon c'est trop facile)
  const proches = Array.from({ length: max }, (_, i) => i + 1)
    .filter((n) => n !== nombre)
    .sort((a, b) => Math.abs(a - nombre) - Math.abs(b - nombre))
    .slice(0, 3)
  const autres = melanger(proches).slice(0, 2)

  return { nombre, cible, objets, choix: melanger([nombre, ...autres]) }
}
