import type { Son } from '../data/sons'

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

// sons : les cartes possibles. parmi : où choisir la bonne réponse (par défaut, n'importe laquelle).
// Ex. juste après un passage de niveau : parmi = les nouveaux sons, pour les faire découvrir.
export function creerQuestion(sons: Son[], precedente?: Son, parmi: Son[] = sons): Question {
  const cible = choisirCible(parmi, precedente)
  const distracteurs = melanger(sons.filter((s) => s.id !== cible.id)).slice(0, 2)
  return { cible, choix: melanger([cible, ...distracteurs]) }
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
