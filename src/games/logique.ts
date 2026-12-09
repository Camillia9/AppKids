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
