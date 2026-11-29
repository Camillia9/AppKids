// Le catalogue : quelles catégories (îles) existent, et quels jeux dans chacune.
// Ajouter un jeu à une île = ajouter une ligne ici (+ sa route dans App.tsx).

export type Couleur = 'sable' | 'ciel' | 'herbe' | 'rose' // noms des variables de theme.css
export type Icone = 'livre'

export interface Jeu {
  id: string     // morceau d'URL : /lecture/<id>
  apercu: string // exemple affiché sur le bouton (l'enfant ne lit pas encore les consignes)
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
      { id: 'sons', apercu: 'a i o' },
      { id: 'syllabes', apercu: 'la mi ro' },
      { id: 'construire', apercu: 'm + a' },
    ],
  },
]

export const trouverCategorie = (id: string | undefined) =>
  categories.find((c) => c.id === id)
