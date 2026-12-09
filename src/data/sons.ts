export type TypeSon = 'voyelle' | 'syllabe' | 'mot'

export interface Son {
  id: string          // nom du fichier audio (sans accent)
  texte: string       // ce qu'on affiche à l'écran
  type: TypeSon
  manche: number      // à partir de quel niveau ce son apparaît dans les jeux
  lettres?: string[]  // syllabes : les lettres à assembler
  emoji?: string      // mots : l'image associée
}

// Ordre d'apparition : au niveau 1, seulement les sons de la manche 1 ;
// au niveau 2, on AJOUTE ceux de la manche 2 (les anciens restent → révision), etc.
// ⚠️ Il faut au moins 3 sons en manche 1 pour chaque type (le jeu affiche 3 cartes).
export const sons: Son[] = [
  // Voyelles
  { id: 'a', texte: 'a', type: 'voyelle', manche: 1 },
  { id: 'i', texte: 'i', type: 'voyelle', manche: 1 },
  { id: 'o', texte: 'o', type: 'voyelle', manche: 1 },
  { id: 'u', texte: 'u', type: 'voyelle', manche: 2 },
  { id: 'e', texte: 'é', type: 'voyelle', manche: 3 },

  // Syllabes : on commence avec « m », puis « l », puis « r »
  { id: 'ma', texte: 'ma', type: 'syllabe', manche: 1, lettres: ['m', 'a'] },
  { id: 'mi', texte: 'mi', type: 'syllabe', manche: 1, lettres: ['m', 'i'] },
  { id: 'mo', texte: 'mo', type: 'syllabe', manche: 1, lettres: ['m', 'o'] },
  { id: 'la', texte: 'la', type: 'syllabe', manche: 2, lettres: ['l', 'a'] },
  { id: 'li', texte: 'li', type: 'syllabe', manche: 2, lettres: ['l', 'i'] },
  { id: 'lo', texte: 'lo', type: 'syllabe', manche: 2, lettres: ['l', 'o'] },
  { id: 'mu', texte: 'mu', type: 'syllabe', manche: 3, lettres: ['m', 'u'] },
  { id: 'lu', texte: 'lu', type: 'syllabe', manche: 3, lettres: ['l', 'u'] },
  { id: 'ra', texte: 'ra', type: 'syllabe', manche: 4, lettres: ['r', 'a'] },
  { id: 'ri', texte: 'ri', type: 'syllabe', manche: 4, lettres: ['r', 'i'] },
  { id: 'ro', texte: 'ro', type: 'syllabe', manche: 4, lettres: ['r', 'o'] },
  { id: 'ru', texte: 'ru', type: 'syllabe', manche: 4, lettres: ['r', 'u'] },

  // Mots : un emoji sert d'image (des mots qu'on sait dessiner, faits de syllabes connues)
  { id: 'lama', texte: 'lama', type: 'mot', manche: 1, emoji: '🦙' },
  { id: 'moto', texte: 'moto', type: 'mot', manche: 1, emoji: '🏍️' },
  { id: 'rat',  texte: 'rat',  type: 'mot', manche: 1, emoji: '🐀' },
  { id: 'lit',  texte: 'lit',  type: 'mot', manche: 2, emoji: '🛏️' },
  { id: 'riz',  texte: 'riz',  type: 'mot', manche: 2, emoji: '🍚' },
  { id: 'ami',  texte: 'ami',  type: 'mot', manche: 3, emoji: '👫' }, // plus dur à reconnaître en image
]

export const audioUrl = (son: Son) => `/sounds/${son.id}.m4a`
