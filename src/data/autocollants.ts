// Les autocollants à collectionner, dans l'ordre où on les gagne
// (le 1er au 1er passage de niveau, le 2e au 2e… tous jeux confondus).
// id = nom du fichier audio : /sounds/animal-<id>.m4a (sans accent)

export interface Autocollant {
  id: string
  emoji: string
  nom: string // écrit sous l'autocollant, et dit à voix haute quand on le touche
}

export const autocollants: Autocollant[] = [
  { id: 'renard', emoji: '🦊', nom: 'renard' },
  { id: 'tortue', emoji: '🐢', nom: 'tortue' },
  { id: 'hibou', emoji: '🦉', nom: 'hibou' },
  { id: 'pieuvre', emoji: '🐙', nom: 'pieuvre' },
  { id: 'lion', emoji: '🦁', nom: 'lion' },
  { id: 'panda', emoji: '🐼', nom: 'panda' },
  { id: 'lapin', emoji: '🐰', nom: 'lapin' },
  { id: 'grenouille', emoji: '🐸', nom: 'grenouille' },
  { id: 'singe', emoji: '🐵', nom: 'singe' },
  { id: 'cochon', emoji: '🐷', nom: 'cochon' },
  { id: 'koala', emoji: '🐨', nom: 'koala' },
  { id: 'tigre', emoji: '🐯', nom: 'tigre' },
  { id: 'poussin', emoji: '🐥', nom: 'poussin' },
  { id: 'baleine', emoji: '🐳', nom: 'baleine' },
  { id: 'papillon', emoji: '🦋', nom: 'papillon' },
  { id: 'escargot', emoji: '🐌', nom: 'escargot' },
  { id: 'dauphin', emoji: '🐬', nom: 'dauphin' },
  { id: 'souris', emoji: '🐭', nom: 'souris' },
  { id: 'ours', emoji: '🐻', nom: 'ours' },
  { id: 'abeille', emoji: '🐝', nom: 'abeille' },
  { id: 'chat', emoji: '🐱', nom: 'chat' },
  { id: 'chien', emoji: '🐶', nom: 'chien' },
  { id: 'vache', emoji: '🐮', nom: 'vache' },
  { id: 'licorne', emoji: '🦄', nom: 'licorne' },
]
