// Le catalogue : quelles catégories (îles) existent, et quels jeux dans chacune.
// Ajouter un jeu à une île = ajouter une ligne ici (+ sa route dans App.tsx).

export type Couleur = 'sable' | 'ciel' | 'herbe' | 'rose' // noms des variables de theme.css
export type Icone = 'livre' | 'formes' | 'crayon'

export interface Jeu {
  id: string        // morceau d'URL : /lecture/<id>
  nom: string
  apercu: string[]  // les tuiles d'exemple sur la carte du jeu (l'enfant ne lit pas encore
                    // les consignes) ; '+' et '=' sont des signes, un emoji est une image
  fond: Couleur     // couleur pâle derrière l'aperçu
}

export interface Categorie {
  id: string     // morceau d'URL : /<id>
  nom: string
  couleur: Couleur
  icone: Icone
  jeux: Jeu[]
}

export const categories: Categorie[] = [
  {
    id: 'lecture',
    nom: 'Lecture',
    couleur: 'sable',
    icone: 'livre',
    jeux: [
      { id: 'sons', nom: 'Les sons', apercu: ['a', 'i', 'o'], fond: 'ciel' },
      { id: 'syllabes', nom: 'Les syllabes', apercu: ['la', 'mi', 'ro'], fond: 'herbe' },
      { id: 'construire', nom: 'Construis', apercu: ['m', '+', 'a', '=', 'ma'], fond: 'rose' },
      { id: 'mots', nom: 'Les mots', apercu: ['🦙', '🏍️', '🐀'], fond: 'sable' },
      { id: 'ecrire', nom: 'Écris le mot', apercu: ['🦙', 'la', 'ma'], fond: 'ciel' },
    ],
  },
  {
    id: 'logique',
    nom: 'Logique',
    couleur: 'herbe',
    icone: 'formes',
    jeux: [
      { id: 'suite', nom: 'La suite', apercu: ['🍎', '🍌', '🍎', '?'], fond: 'ciel' },
      { id: 'compter', nom: 'Compter', apercu: ['🐟', '🐟', '=', '2'], fond: 'rose' },
      { id: 'intrus', nom: "L'intrus", apercu: ['🐶', '🐱', '🚗'], fond: 'sable' },
      { id: 'memoire', nom: 'Mémoire', apercu: ['🐶', '❓', '🐶'], fond: 'herbe' },
    ],
  },
  {
    id: 'ecriture',
    nom: 'Écriture',
    couleur: 'ciel',
    icone: 'crayon',
    jeux: [
      { id: 'dictee', nom: 'La dictée', apercu: ['🦙', '=', 'lama'], fond: 'sable' },
      { id: 'relier', nom: 'Relie les points', apercu: ['1', '2', '3', '=', 'l'], fond: 'rose' },
      { id: 'majuscules', nom: 'Majuscules', apercu: ['A', '=', 'a'], fond: 'herbe' },
      { id: 'tracer', nom: 'Trace au doigt', apercu: ['👆', '=', 'l'], fond: 'ciel' },
    ],
  },
]

export const trouverCategorie = (id: string | undefined) =>
  categories.find((c) => c.id === id)
