// Les familles d'images du jeu « L'intrus ».
// groupe : des familles proches (fruits et légumes = de la nourriture). Aux niveaux difficiles,
// l'intrus vient du MÊME groupe (une carotte parmi des fruits) : il faut vraiment réfléchir.
// Des emoji simples (sans variante) ; une image n'appartient qu'à UNE famille (un test le vérifie).

export interface Image {
  emoji: string
  id: string  // nom du fichier audio : /sounds/nom-<id>.m4a (sans accent)
  nom: string // ce que dit la voix quand on touche l'intrus (« lapin »)
}

export interface Famille {
  id: string
  groupe: string
  images: Image[] // au moins 4 (jusqu'à 4 images « pareilles » à l'écran)
}

export const familles: Famille[] = [
  {
    id: 'animaux', groupe: 'animaux', images: [
      { emoji: '🐶', id: 'chien', nom: 'chien' },
      { emoji: '🐱', id: 'chat', nom: 'chat' },
      { emoji: '🐭', id: 'souris', nom: 'souris' },
      { emoji: '🐰', id: 'lapin', nom: 'lapin' },
      { emoji: '🦊', id: 'renard', nom: 'renard' },
      { emoji: '🐻', id: 'ours', nom: 'ours' },
      { emoji: '🐼', id: 'panda', nom: 'panda' },
      { emoji: '🐸', id: 'grenouille', nom: 'grenouille' },
    ],
  },
  {
    id: 'mer', groupe: 'animaux', images: [
      { emoji: '🐟', id: 'poisson', nom: 'poisson' },
      { emoji: '🐙', id: 'pieuvre', nom: 'pieuvre' },
      { emoji: '🐳', id: 'baleine', nom: 'baleine' },
      { emoji: '🐬', id: 'dauphin', nom: 'dauphin' },
      { emoji: '🦀', id: 'crabe', nom: 'crabe' },
      { emoji: '🦐', id: 'crevette', nom: 'crevette' },
      { emoji: '🦈', id: 'requin', nom: 'requin' },
    ],
  },
  {
    id: 'insectes', groupe: 'animaux', images: [
      { emoji: '🐞', id: 'coccinelle', nom: 'coccinelle' },
      { emoji: '🐝', id: 'abeille', nom: 'abeille' },
      { emoji: '🦋', id: 'papillon', nom: 'papillon' },
      { emoji: '🐛', id: 'chenille', nom: 'chenille' },
      { emoji: '🐜', id: 'fourmi', nom: 'fourmi' },
      { emoji: '🦗', id: 'sauterelle', nom: 'sauterelle' },
    ],
  },
  {
    id: 'fruits', groupe: 'nourriture', images: [
      { emoji: '🍎', id: 'pomme', nom: 'pomme' },
      { emoji: '🍌', id: 'banane', nom: 'banane' },
      { emoji: '🍇', id: 'raisin', nom: 'raisin' },
      { emoji: '🍓', id: 'fraise', nom: 'fraise' },
      { emoji: '🍒', id: 'cerise', nom: 'cerise' },
      { emoji: '🍐', id: 'poire', nom: 'poire' },
      { emoji: '🍊', id: 'orange', nom: 'orange' },
      { emoji: '🍑', id: 'peche', nom: 'pêche' },
    ],
  },
  {
    id: 'legumes', groupe: 'nourriture', images: [
      { emoji: '🥕', id: 'carotte', nom: 'carotte' },
      { emoji: '🥦', id: 'brocoli', nom: 'brocoli' },
      { emoji: '🌽', id: 'mais', nom: 'maïs' },
      { emoji: '🍆', id: 'aubergine', nom: 'aubergine' },
      { emoji: '🥔', id: 'pomme-de-terre', nom: 'pomme de terre' },
      { emoji: '🥒', id: 'concombre', nom: 'concombre' },
    ],
  },
  {
    id: 'vehicules', groupe: 'vehicules', images: [
      { emoji: '🚗', id: 'voiture', nom: 'voiture' },
      { emoji: '🚌', id: 'bus', nom: 'bus' },
      { emoji: '🚲', id: 'velo', nom: 'vélo' },
      { emoji: '🚀', id: 'fusee', nom: 'fusée' },
      { emoji: '🚂', id: 'train', nom: 'train' },
      { emoji: '🚁', id: 'helicoptere', nom: 'hélicoptère' },
      { emoji: '🚜', id: 'tracteur', nom: 'tracteur' },
      { emoji: '🚒', id: 'camion-pompiers', nom: 'camion de pompiers' },
    ],
  },
  {
    id: 'vetements', groupe: 'vetements', images: [
      { emoji: '👕', id: 'tee-shirt', nom: 'tee-shirt' },
      { emoji: '👖', id: 'pantalon', nom: 'pantalon' },
      { emoji: '👗', id: 'robe', nom: 'robe' },
      { emoji: '🧦', id: 'chaussettes', nom: 'chaussettes' },
      { emoji: '🧢', id: 'casquette', nom: 'casquette' },
      { emoji: '👟', id: 'basket', nom: 'basket' },
      { emoji: '🧤', id: 'gants', nom: 'gants' },
      { emoji: '🧣', id: 'echarpe', nom: 'écharpe' },
    ],
  },
  {
    id: 'ballons', groupe: 'jeux', images: [
      { emoji: '⚽', id: 'ballon-foot', nom: 'ballon de foot' },
      { emoji: '🏀', id: 'ballon-basket', nom: 'ballon de basket' },
      { emoji: '🎾', id: 'balle-tennis', nom: 'balle de tennis' },
      { emoji: '🏈', id: 'ballon-rugby', nom: 'ballon de rugby' },
      { emoji: '⚾', id: 'balle-baseball', nom: 'balle de baseball' },
      { emoji: '🏐', id: 'ballon-volley', nom: 'ballon de volley' },
    ],
  },
]

// Retrouver une image à partir de son emoji (pour dire son nom)
export const imageDe = (emoji: string) => familles.flatMap((f) => f.images).find((i) => i.emoji === emoji)
